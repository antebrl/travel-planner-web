import { useTripsServiceGetTrips } from "@/openapi/queries";
import { BaseLayout } from "@/components/BaseLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const TripsPage = () => {
  const [search, setSearch] = useState("");
  const { data: trips } = useTripsServiceGetTrips({ search });

  return (
    <BaseLayout>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">All Trips</h1>
          <Link
            to="/trips/new"
            className="bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 rounded-md"
          >
            Create New Trip
          </Link>
        </div>

        <div className="w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search trips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips?.map((trip) => (
            <Link key={trip.id} to={`/trips/${trip.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{trip.name}</CardTitle>
                  <CardDescription>
                    {trip.startDate && trip.endDate
                      ? `${format(new Date(trip.startDate), "MMM d, yyyy")} - ${format(
                          new Date(trip.endDate),
                          "MMM d, yyyy"
                        )}`
                      : "No dates set"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {trip.description || "No description"}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">
                        {trip.destinations?.length || 0} destinations
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {trip.participants?.length || 0} participants
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};