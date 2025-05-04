import { useTripsServiceGetTripsByTripId } from "@/openapi/queries";
import { BaseLayout } from "@/components/BaseLayout";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const TripDetailsPage = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const { data: trip } = useTripsServiceGetTripsByTripId({ tripId: tripId! });

  if (!trip) return null;

  return (
    <BaseLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">{trip.name}</h1>
          {trip.startDate && trip.endDate && (
            <p className="text-muted-foreground">
              {format(new Date(trip.startDate), "MMM d, yyyy")} -{" "}
              {format(new Date(trip.endDate), "MMM d, yyyy")}
            </p>
          )}
          <p className="mt-4">{trip.description}</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Destinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trip.destinations?.map((destination) => (
              <Card key={destination.id}>
                <CardHeader>
                  <CardTitle>{destination.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{destination.description}</p>
                  {destination.startDate && destination.endDate && (
                    <p className="text-sm mt-2">
                      {format(new Date(destination.startDate), "MMM d")} -{" "}
                      {format(new Date(destination.endDate), "MMM d")}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Participants</h2>
          <div className="flex flex-wrap gap-2">
            {trip.participants?.map((participant) => (
              <div
                key={participant.id}
                className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
              >
                {participant.name}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Expenses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trip.expenses?.map((expense) => (
              <Card key={expense.id}>
                <CardHeader>
                  <CardTitle>{expense.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold">
                    ${(expense.amount / 100).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {expense.category}
                  </p>
                  {expense.date && (
                    <p className="text-sm mt-2">
                      {format(new Date(expense.date), "MMM d, yyyy")}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};