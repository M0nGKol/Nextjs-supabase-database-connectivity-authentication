-- Add auth_user_id and relax name/age for existing "users" tables created before Supabase auth.
-- Safe to run if the table was created by 0000 (column already exists).
DO $$ BEGIN IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public'
    AND table_name = 'users'
) THEN IF NOT EXISTS (
  SELECT 1
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'users'
    AND column_name = 'auth_user_id'
) THEN
ALTER TABLE "users"
ADD COLUMN "auth_user_id" uuid UNIQUE;
END IF;
ALTER TABLE "users"
ALTER COLUMN "name" DROP NOT NULL;
ALTER TABLE "users"
ALTER COLUMN "age" DROP NOT NULL;
END IF;
END $$;