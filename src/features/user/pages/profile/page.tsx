import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { Card, PageHeader, UserAvatar } from "@components";
import { useAuth } from "@hooks";
import { useProfile } from "@features/user/hooks";
import styles from "./profile.module.css";

export function UserProfilePage(){
    const { userId = "" } = useParams();
    const { user } = useAuth();
    const profile = useProfile(userId);
    const data = profile.data;
    const own = data?.id === user.id;

    useEffect(() => {
        document.title = data ? `Piecentage - ${data.displayName}` : "Piecentage - Profile";
    }, [data]);

    if(profile.isError){
        return(
            <main id="page-user-profile" className="page" role="alert">
                <p className="text-summary">This player doesn't exist.</p>
            </main>
        );
    }

    if(!data){
        return <main id="page-user-profile" className="page" aria-busy="true" />;
    }

    return(
        <main id="page-user-profile" className="page" >
            <div className={styles.head}>
                <UserAvatar className={styles.avatar} color={data.avatarColor} name={data.displayName} />
                <PageHeader
                    align="left"
                    title={data.displayName}
                    subtitle={data.username ? `@${data.username}` : "Guest"}
                />
            </div>
            {data.bio && <p className={styles.bio}>{data.bio}</p>}
            {own && (
                <div className={styles.actions}>
                    <Link to={`/user/${data.id}/edit`}>Edit profile</Link>
                    {data.isGuest && <Link to="/register">Create an account to keep your progress</Link>}
                </div>
            )}
            {data.stats ? (
                <Card title="Stats">
                    <dl className={styles.stats}>
                        <div><dt>Games finished</dt><dd>{data.stats.gamesCompleted}</dd></div>
                        <div><dt>Best solo score</dt><dd>{data.stats.bestSoloScore}</dd></div>
                        <div><dt>Best daily score</dt><dd>{data.stats.bestDailyScore}</dd></div>
                        <div><dt>Daily streak</dt><dd>{data.stats.streak}</dd></div>
                        <div><dt>Best streak</dt><dd>{data.stats.bestStreak}</dd></div>
                    </dl>
                </Card>
            ) : (
                <p className="text-summary">This player keeps their stats private.</p>
            )}
        </main>
    );
}
