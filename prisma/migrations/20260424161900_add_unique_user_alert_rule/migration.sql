-- Prevent duplicated alert rules for the same user, certification, alert type, and channel.
WITH ranked_alerts AS (
  SELECT
    id,
    ROW_NUMBER() OVER (
      PARTITION BY "userId", "certificationId", "alertType", "channel"
      ORDER BY "createdAt" ASC, id ASC
    ) AS rn
  FROM "UserAlert"
)
DELETE FROM "UserAlert"
WHERE id IN (
  SELECT id
  FROM ranked_alerts
  WHERE rn > 1
);

CREATE UNIQUE INDEX "UserAlert_userId_certificationId_alertType_channel_key"
ON "UserAlert"("userId", "certificationId", "alertType", "channel");
