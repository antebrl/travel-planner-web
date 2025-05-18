import Dashboard from '@/pages/dashboard';
import Destinations from '@/pages/destinations';
import DestinationDetails from '@/pages/destinations/destination-details';
import EditDestination from '@/pages/destinations/edit-destination';
import NewDestination from '@/pages/destinations/new-destination';
import NotFound from '@/pages/not-found';
import Trips from '@/pages/trips';
import EditTrip from '@/pages/trips/edit-trip';
import NewTrip from '@/pages/trips/new-trip';
import TripDetails from '@/pages/trips/trip-details';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '@/layout/layout';
import { Outlet } from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: (
      <Layout>
        <Outlet />
      </Layout>
    ),
    children: [
      {
        path: '/',
        element: <Dashboard />,
      },
      {
        path: '/trips',
        element: <Trips />,
      },
      {
        path: '/trips/new',
        element: <NewTrip />,
      },
      {
        path: '/trips/:id',
        element: <TripDetails />,
      },
      {
        path: '/trips/:id/edit',
        element: <EditTrip />,
      },
      {
        path: '/destinations',
        element: <Destinations />,
      },
      {
        path: '/destinations/new',
        element: <NewDestination />,
      },
      {
        path: '/destinations/:id',
        element: <DestinationDetails />,
      },
      {
        path: '/destinations/:id/edit',
        element: <EditDestination />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
