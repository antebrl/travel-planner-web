CREATE TYPE "public"."expense_category" AS ENUM('food', 'transport', 'accommodation', 'activities', 'other');--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "expenses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"trip_id" uuid NOT NULL,
	"amount" integer NOT NULL,
	"category" "expense_category" NOT NULL,
	"name" varchar(256) NOT NULL,
	"date" date DEFAULT now() NOT NULL,
	"paid_by_id" uuid
);
--> statement-breakpoint
ALTER TABLE "trips" ADD COLUMN "budget" integer;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "expenses" ADD CONSTRAINT "expenses_trip_id_trips_id_fk" FOREIGN KEY ("trip_id") REFERENCES "public"."trips"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "expenses" ADD CONSTRAINT "expenses_paid_by_id_trip_participants_id_fk" FOREIGN KEY ("paid_by_id") REFERENCES "public"."trip_participants"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
