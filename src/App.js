import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Vehicles from './pages/Vehicles';
import VehicleDetail from './pages/VehicleDetail';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import BookingDetails from './pages/BookingDetails';
import UserDashboard from './pages/UserDashboard';
import CancellationList from './pages/CancellationList';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/about" component={About} />
          <Route path="/vehicles" component={Vehicles} />
          <Route path="/vehicle/:id" component={VehicleDetail} />
          <ProtectedRoute path="/admin" component={AdminDashboard} />
          <ProtectedRoute path="/user-dashboard" component={UserDashboard} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/booking-details" component={BookingDetails} />
          <ProtectedRoute path="/cancellations" component={CancellationList} />
        </Switch>
        <Footer />
      </div>
    </Router>
  );
}

export default App;