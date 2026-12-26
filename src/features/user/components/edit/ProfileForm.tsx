import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Field, Switch } from "@components";
import type { ApiUser } from "@types";
import { useUpdatePreferences, useUpdateProfile, messageOf } from "@features/user/hooks";
import styles from "./edit.module.css";

const schema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "Enter a name")
    .max(40)
    .refine((value) => !/[<>]/.test(value), "Not allowed"),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,20}$/, "Use 3 to 20 letters, numbers or underscores")
    .optional(),
  bio: z
    .string()
    .trim()
    .max(160)
    .refine((value) => !/[<>]/.test(value), "Not allowed"),
});

type Values = z.infer<typeof schema>;

export function ProfileForm({ user }: { user: ApiUser }) {
  const update = useUpdateProfile();
  const prefs = useUpdatePreferences();
  const [color, setColor] = useState(user.avatarColor);
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      displayName: user.displayName,
      username: user.isGuest ? undefined : user.username,
      bio: user.bio,
    },
  });

  return (
    <>
      <form
        className={styles.stack}
        noValidate
        onSubmit={handleSubmit((values) => update.mutate({ ...values, avatarColor: color }))}
      >
        <Field
          label="Display name"
          max={40}
          error={errors.displayName?.message}
          {...register("displayName")}
        />
        {!user.isGuest && (
          <Field
            label="Username"
            autoCapitalize="off"
            max={20}
            error={errors.username?.message}
            {...register("username")}
          />
        )}
        <Field
          label="Bio"
          max={160}
          error={errors.bio?.message}
          {...register("bio")}
        />
        <div
          role="radiogroup"
          aria-label="Avatar colour"
          className={styles.swatches}
        >
          {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={color === n}
              aria-label={`Colour ${n}`}
              title={`Colour ${n}`}
              className={styles.swatch}
              style={{ background: `var(--slice-${n})` }}
              onClick={() => setColor(n)}
            />
          ))}
        </div>
        {update.error && (
          <p
            className={styles.error}
            role="alert"
          >
            {messageOf(update.error)}
          </p>
        )}
        <Button
          label="Save profile"
          variant="primary"
          disabled={update.isPending || (!isDirty && color === user.avatarColor)}
          onClick={() =>
            void handleSubmit((values) => update.mutate({ ...values, avatarColor: color }))()
          }
        />
      </form>
      <div className={styles.stack}>
        <Switch
          label="Reduce motion"
          checked={user.preferences.motion === "reduce"}
          onCheckedChange={(checked) => prefs.mutate({ motion: checked ? "reduce" : "system" })}
        />
        <Switch
          label="Show my stats on my profile"
          checked={user.preferences.publicStats}
          onCheckedChange={(checked) => prefs.mutate({ publicStats: checked })}
        />
      </div>
    </>
  );
}
