import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Account        from './pages/Account';
import Home           from './pages/Home';
import MyCards        from './pages/MyCards';
import MyHL           from './pages/MyHL';
import Profile        from './pages/Profile';
import Scan           from './pages/Scan';
import Onboarding     from './pages/Onboarding';
import Explore        from './pages/Explore';
import BusinessDetail from './pages/BusinessDetail';
import RewardHistory  from './pages/RewardHistory';
import Notifications  from './pages/Notifications';
import EditProfile    from './pages/EditProfile';
import AppSettings    from './pages/AppSettings';
import StampWallet    from './pages/StampWallet';
import StampActivity  from './pages/StampActivity';
import { FAQ, Feedback, Terms, PrivacyPolicy } from './pages/StaticPages';
import { MerchantPlanExpired, BusinessInactive, StampsExpired, ScanFailed, Offline, AlreadyStampedToday, NotFound } from './pages/ErrorPages';
import { HushPass, Gifting, StampMoment } from './pages/NewPages';
import { Login, Register, VerifyEmail, ForgotPassword } from './pages/AuthPages';
import { AppSecurity, PinLogin } from './pages/SecurityPages';
import { RewardsAvailable, ExpiringStamps } from './pages/FilteredCardViews';
import { ReferBusiness, CommonPhrase } from './pages/UtilityPages';
import { TierStatus, ReferFriend } from './pages/FuturePlaceholders';

function RootRedirect() {
  const onboarded = localStorage.getItem("hl_onboarded");
  const pinEnabled = localStorage.getItem("hl_pin_enabled");
  if (!onboarded) return <Navigate to="/Login" replace />;
  if (pinEnabled) return <Navigate to="/PinLogin" replace />;
  return <Navigate to="/Home" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root redirect with auth + PIN logic */}
        <Route path="/" element={<RootRedirect />} />

        {/* Core pages */}
        <Route path="/Home"                    element={<Home />} />
        <Route path="/MyCards"                 element={<MyCards />} />
        <Route path="/MyHL"                    element={<MyHL />} />
        <Route path="/Scan"                    element={<Scan />} />
        <Route path="/Account"                 element={<Account />} />
        <Route path="/Profile"                 element={<Profile />} />
        <Route path="/Onboarding"              element={<Onboarding />} />
        <Route path="/Explore"                 element={<Explore />} />
        <Route path="/Business/:id"            element={<BusinessDetail />} />
        <Route path="/EditProfile"             element={<EditProfile />} />
        <Route path="/Settings"                element={<AppSettings />} />
        <Route path="/Notifications"           element={<Notifications />} />
        <Route path="/RewardHistory"           element={<RewardHistory />} />
        <Route path="/StampWallet"             element={<StampWallet />} />
        <Route path="/StampActivity"           element={<StampActivity />} />

        {/* Auth pages */}
        <Route path="/Login"                   element={<Login />} />
        <Route path="/Register"                element={<Register />} />
        <Route path="/VerifyEmail"             element={<VerifyEmail />} />
        <Route path="/ForgotPassword"          element={<ForgotPassword />} />

        {/* Security pages */}
        <Route path="/AppSecurity"             element={<AppSecurity />} />
        <Route path="/PinLogin"                element={<PinLogin />} />

        {/* Filtered card views */}
        <Route path="/RewardsAvailable"        element={<RewardsAvailable />} />
        <Route path="/ExpiringStamps"          element={<ExpiringStamps />} />

        {/* Utility pages */}
        <Route path="/ReferBusiness"           element={<ReferBusiness />} />
        <Route path="/CommonPhrase"            element={<CommonPhrase />} />

        {/* Static pages */}
        <Route path="/FAQ"                     element={<FAQ />} />
        <Route path="/Feedback"                element={<Feedback />} />
        <Route path="/Terms"                   element={<Terms />} />
        <Route path="/Privacy"                 element={<PrivacyPolicy />} />

        {/* Premium & features */}
        <Route path="/HushPass"                element={<HushPass />} />
        <Route path="/Gift"                    element={<Gifting />} />
        <Route path="/StampMoment"             element={<StampMoment />} />
        <Route path="/TierStatus"              element={<TierStatus />} />
        <Route path="/ReferFriend"             element={<ReferFriend />} />

        {/* Error pages */}
        <Route path="/error/merchant-expired"  element={<MerchantPlanExpired />} />
        <Route path="/error/business-inactive" element={<BusinessInactive />} />
        <Route path="/error/stamps-expired"    element={<StampsExpired />} />
        <Route path="/error/scan-failed"       element={<ScanFailed />} />
        <Route path="/error/offline"           element={<Offline />} />
        <Route path="/error/already-stamped"   element={<AlreadyStampedToday />} />

        {/* 404 catch-all */}
        <Route path="*"                        element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
