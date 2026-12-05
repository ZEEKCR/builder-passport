CREATE TYPE "public"."experience_level" AS ENUM('first_hack', 'some_hackathon', 'agentic_builder', 'expert');--> statement-breakpoint
ALTER TABLE "profiles" ADD COLUMN "experience_level" "experience_level";--> statement-breakpoint
ALTER TABLE "profiles" ADD COLUMN "dev_badge" boolean DEFAULT false NOT NULL;