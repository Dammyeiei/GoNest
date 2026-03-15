import { createBrowserRouter } from "react-router";
import { Onboarding } from "./components/screens/Onboarding";
import { Login } from "./components/screens/Login";
import { Register } from "./components/screens/Register";
import { VerifyPhone } from "./components/screens/VerifyPhone";
import { Home } from "./components/screens/Home";
import { Search } from "./components/screens/Search";
import { LocationPermission } from "./components/screens/LocationPermission";
import { TripDetails } from "./components/screens/TripDetails";
import { BookSeat } from "./components/screens/BookSeat";
import { DriverSetup } from "./components/screens/DriverSetup";
import { CreateTrip } from "./components/screens/CreateTrip";
import { MyTrips } from "./components/screens/MyTrips";
import { EditTrip } from "./components/screens/EditTrip";
import { ActiveTrip } from "./components/screens/ActiveTrip";
import { TripTracking } from "./components/screens/TripTracking";
import { Messages } from "./components/screens/Messages";
import { ChatDetail } from "./components/screens/ChatDetail";
import { Profile } from "./components/screens/Profile";
import { Notifications } from "./components/screens/Notifications";
import { Membership } from "./components/screens/Membership";
import { MyMembership } from "./components/screens/MyMembership";
import { MyCars } from "./components/screens/MyCars";
import { SafetyCenter } from "./components/screens/SafetyCenter";
import { EmergencyContacts } from "./components/screens/EmergencyContacts";
import { ShareTrip } from "./components/screens/ShareTrip";
import { DatabaseSetup } from "./components/screens/DatabaseSetup";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Onboarding,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/verify-phone",
    Component: VerifyPhone,
  },
  {
    path: "/database-setup",
    Component: DatabaseSetup,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/search",
    Component: Search,
  },
  {
    path: "/privacy/location",
    Component: LocationPermission,
  },
  {
    path: "/trip/:id",
    Component: TripDetails,
  },
  {
    path: "/book/:id",
    Component: BookSeat,
  },
  {
    path: "/driver-setup",
    Component: DriverSetup,
  },
  {
    path: "/create-trip",
    Component: CreateTrip,
  },
  {
    path: "/my-trips",
    Component: MyTrips,
  },
  {
    path: "/edit-trip/:id",
    Component: EditTrip,
  },
  {
    path: "/active-trip/:id",
    Component: ActiveTrip,
  },
  {
    path: "/tracking/:id",
    Component: TripTracking,
  },
  {
    path: "/messages",
    Component: Messages,
  },
  {
    path: "/chat/:id",
    Component: ChatDetail,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/notifications",
    Component: Notifications,
  },
  {
    path: "/membership",
    Component: Membership,
  },
  {
    path: "/my-membership",
    Component: MyMembership,
  },
  {
    path: "/my-cars",
    Component: MyCars,
  },
  {
    path: "/safety-center",
    Component: SafetyCenter,
  },
  {
    path: "/emergency-contacts",
    Component: EmergencyContacts,
  },
  {
    path: "/share-trip/:id",
    Component: ShareTrip,
  },
  {
    path: "/share-trip",
    Component: ShareTrip,
  },
]);