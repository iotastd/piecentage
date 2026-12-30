"""Browser checks of the critical flows. Run against a DISPOSABLE database: it creates users and puzzles.

Start the API (NODE_ENV=development, seeded) and the website, then:
  pip install playwright pymongo && playwright install chromium
  MONGODB_NAME=<the API's database> python e2e/flows.py
"""
import os,re,sys,time,datetime
from playwright.sync_api import sync_playwright, expect
from pymongo import MongoClient
B=os.environ.get("APP_URL","http://localhost:5173"); errors=[]
db=MongoClient(os.environ.get("MONGODB_URI","mongodb://127.0.0.1:27017"))[os.environ.get("MONGODB_NAME","e2e")]
failed=[]
def step(name,fn):
    try: fn(); print("PASS",name,flush=True)
    except Exception as e: failed.append(name); print("FAIL",name,str(e)[:600],flush=True)
with sync_playwright() as pw:
    b=pw.chromium.launch()
    def page():
        p=b.new_context(viewport={"width":390,"height":800}).new_page()
        p.set_default_timeout(10000)
        p.on("pageerror", lambda e: errors.append(str(e)))
        return p
    seq=[0]
    def member(premium=False,role=None):
        p=page(); seq[0]+=1; name=f"u{int(time.time())%100000}_{seq[0]}"
        r=p.request.post(B+"/api/v1/auth/register",data={"username":name,"email":name+"@x.io","password":"correct-horse-42"})
        assert r.status==201,r.text()
        change={}
        if premium: change["premiumUntil"]=datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(days=1)
        if role: change["role"]=role
        if change: db.users.update_one({"username":name},{"$set":change})
        p.goto(B+"/"); p.evaluate("localStorage.setItem('pc-member','1')"); p.reload()
        return p,name
    w=page(); w.goto(B+"/",timeout=60000); w.wait_for_timeout(4000)
    a,an=member(); c=page()
    def rooms():
        a.goto(B+"/room/host"); a.get_by_role("button",name="Create").click()
        a.wait_for_url(re.compile(r"/room/\d{6}/lobby")); code=a.url.split("/")[-2]
        c.goto(B+"/room/join"); c.locator("#room-join-code").fill(code); c.wait_for_url(re.compile(code+"/lobby"))
        a.get_by_role("button",name="Start").click()
        for p in (a,c): expect(p.get_by_role("timer")).to_be_visible(timeout=15000)
        c.get_by_role("button",name="Lock it in").click(); a.get_by_role("button",name="Lock it in").click()
        expect(a.get_by_role("button",name=re.compile("Next round in"))).to_be_visible()
        expect(a.get_by_role("timer")).to_be_visible(timeout=20000)
    step("room: host, join, synced start, countdown completes",rooms)
    def leave():
        c.get_by_role("button",name="Leave room").click(); c.get_by_role("button",name="Leave",exact=True).click()
        c.wait_for_url(B+"/room/join"); time.sleep(3); assert c.url==B+"/room/join",c.url
        a.wait_for_url(re.compile("/result")); expect(a.get_by_text("ended early")).to_be_visible()
    step("room: leave stays left; other gets results",leave)
    def rehost():
        a.goto(B+"/room/host"); a.get_by_role("button",name="Create").click(); a.wait_for_url(re.compile(r"/lobby"))
        a.get_by_role("button",name="Leave room").click(); a.get_by_role("button",name="Leave",exact=True).click()
        a.wait_for_url(B+"/room/join"); time.sleep(2); assert a.url==B+"/room/join"; expect(a.get_by_text("Joining")).to_have_count(0)
    step("lobby: host leaves and can rehost",rehost)
    d=page()
    def daily():
        d.goto(B+"/daily")
        for i in range(5):
            d.get_by_role("button",name="Lock it in").click(); d.get_by_role("button",name=re.compile("Continue|View results")).click()
        expect(d.get_by_role("button",name="Get Premium")).to_be_visible()
        d.goto(B+"/"); expect(d.get_by_title("Daily: see today’s results")).to_be_visible()
    step("daily as guest, Get Premium shown, daily card marked done",daily)
    def gates():
        g=page()
        for path,text in [("/solo","Create an account first"),("/room/host","Sign in or create"),("/suggest/puzzles","Sign in or create")]:
            g.goto(B+path); expect(g.get_by_text(text)).to_be_visible()
        g.goto(B+"/nope"); expect(g.get_by_text("Page not found")).to_be_visible()
        g.goto(B+"/room/abc"); expect(g.get_by_text("Page not found")).to_be_visible()
        g.goto(B+"/user/nobody_here"); expect(g.get_by_text("This user does not exist")).to_be_visible()
        g.goto(B+"/moderation"); expect(g.get_by_text("Members only")).to_be_visible()
    step("guest gates and invalid routes",gates)
    s,sn=member(premium=True)
    def expired():
        s.clock.install(); s.goto(B+"/solo"); expect(s.get_by_role("timer")).to_be_visible()
        s.clock.fast_forward(61000); s.clock.run_for(500)
        expect(s.get_by_role("button",name="Time's up")).to_be_disabled(); s.clock.run_for(2000)
        assert s.get_by_text("Time's up! Moving on").count()==1
    step("premium solo; expiry locks input once",expired)
    def session():
        g=page(); g.goto(B+"/daily"); expect(g.get_by_role("timer")).to_be_visible()
        g.context.clear_cookies(); g.get_by_role("button",name="Lock it in").click()
        expect(g.get_by_role("timer")).to_be_visible()
    step("expired guest session recovers",session)
    f,fn=member(); h,hn=member()
    def social():
        f.goto(B+f"/user/{hn}"); f.get_by_role("button",name="Add friend").click()
        expect(f.get_by_role("button",name="Cancel request")).to_be_visible()
        h.goto(B+"/inbox"); h.get_by_role("button",name="Accept").click(); expect(h.get_by_text("All caught up!")).to_be_visible()
        h.goto(B+f"/user/{hn}/friends"); expect(h.get_by_text("@"+fn)).to_be_visible()
        f.reload(); f.get_by_role("button",name="More actions").click(); f.get_by_role("menuitem",name="Block user").click()
        f.get_by_role("button",name="Block",exact=True).click(); expect(f.get_by_role("button",name="Unblock")).to_be_visible()
        h.goto(B+f"/user/{fn}"); expect(h.get_by_text("This user does not exist")).to_be_visible()
        f.goto(B+f"/user/{fn}/settings/saftey"); f.get_by_role("button",name="Unblock").click()
        expect(f.get_by_text("You haven’t blocked anyone.")).to_be_visible()
        f.goto(B+f"/user/{hn}"); f.get_by_role("button",name="More actions").click(); f.get_by_role("menuitem",name="Report user").click()
        f.get_by_role("button",name="Send report").click(); expect(f.get_by_text("Report sent")).to_be_visible()
    step("friend, inbox, block, unblock, report",social)
    admin,_=member(role="admin")
    def suggest():
        f.goto(B+"/suggest/puzzles")
        f.get_by_label("Question").fill("How much of a cucumber is water here?")
        f.get_by_label("Slice 1").fill("Water"); f.get_by_label("Slice 2").fill("Rest")
        f.get_by_label("Percent").nth(0).fill("95.5"); f.get_by_label("Percent").nth(1).fill("4.5")
        f.get_by_role("button",name="Send for review").click(); expect(f.get_by_text("· pending")).to_be_visible()
        admin.goto(B+"/moderation"); admin.get_by_role("button",name="Approve").click()
        expect(admin.get_by_text("Nothing waiting.")).to_be_visible()
        f.reload(); expect(f.get_by_text("· approved")).to_be_visible()
    step("suggest puzzle and approve",suggest)
    def settings():
        base=B+f"/user/{fn}/settings"
        f.goto(base+"/accessibility"); sw=f.get_by_role("switch",name="Color blind mode"); sw.click(); expect(sw).to_be_checked()
        expect(f.locator("html")).to_have_attribute("data-color-blind","true"); f.reload(); expect(f.get_by_role("switch",name="Color blind mode")).to_be_checked()
        sw=f.get_by_role("switch",name="Reduce motion"); sw.click(); expect(sw).to_be_checked(); sw.click(); expect(sw).not_to_be_checked()
        f.goto(base+"/prefrences"); f.get_by_role("button",name="Increase").click(); expect(f.get_by_text("Preferences saved").first).to_be_visible()
        f.goto(base); new=fn+"x"; f.get_by_label("Username").fill(new); f.get_by_role("button",name="Change username").click()
        f.wait_for_url(base.replace(fn,new)); f.goto(B+f"/user/{fn}"); f.wait_for_url(B+f"/user/{new}")
        f.go_back(); f.go_forward()
        for sub in ["","/privacy","/security","/prefrences","/saftey","/accessibility"]:
            f.goto(B+f"/user/{new}/settings{sub}"); expect(f.locator("main.page-user-settings")).to_be_visible()
            assert f.evaluate("document.documentElement.scrollWidth<=390"),sub
            f.screenshot(path=f"/tmp/s{sub.replace('/','_')}.png")
        for path in ["/","/premium","/inbox",f"/user/{new}",f"/user/{new}/edit",f"/user/{new}/friends","/suggest/puzzles","/room/join"]:
            f.goto(B+path); expect(f.locator("main").first).to_be_visible()
            assert f.evaluate("document.documentElement.scrollWidth<=390"),path
            f.screenshot(path=f"/tmp/p{path.replace('/','_')}.png")
    step("settings persist, username change redirects, all pages fit 390px",settings)
    def logout():
        f.goto(B+"/"); f.get_by_role("button",name="Account").click(); f.get_by_role("menuitem",name="Log out").click()
        f.get_by_role("button",name="Log out").click(); f.get_by_role("button",name="Account").click()
        expect(f.get_by_role("menuitem",name="Sign in")).to_be_visible()
        f.get_by_role("menuitem",name="Sign in").click()
        f.get_by_label(re.compile("Username|Email",re.I)).fill(hn); f.get_by_label("Password",exact=True).fill("correct-horse-42")
        f.get_by_role("button",name=re.compile("Sign in",re.I)).click(); f.wait_for_url(B+"/")
    step("logout then sign in",logout)
    print("page errors:",errors)
    sys.exit(1 if failed or errors else 0)
