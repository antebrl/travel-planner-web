import { useDestinationsServiceGetDestinations } from "@/openapi/queries";
import { BaseLayout } from "@/components/BaseLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const DestinationsPage = () => {
  const [search, setSearch] = useState("");
  const { data: destinations } = useDestinationsServiceGetDestinations({ search });

  return (
    <BaseLayout>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">All Destinations</h1>
          <Link
            to="/destinations/new"
            className="bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 rounded-md"
          >
            Add New Destination
          </Link>
        </div>

        <div className="w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations?.map((destination) => (
            <Link key={destination.id} to={`/destinations/${destination.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{destination.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {destination.description || "No description"}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">
                        {destination.activities?.length || 0} activities
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {destination.trips?.length || 0} trips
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