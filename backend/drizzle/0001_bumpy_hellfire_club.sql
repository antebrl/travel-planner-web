ALTER TABLE "destinations" ADD COLUMN "images" jsonb DEFAULT '[]'::jsonb;--> statement-breakpoint
ALTER TABLE "destinations" ADD COLUMN "activities" jsonb DEFAULT '[]'::jsonb;