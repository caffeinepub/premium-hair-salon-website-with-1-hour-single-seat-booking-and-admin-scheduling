import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type HourSlot = Nat;
  type Service = {
    id : Nat;
    name : Text;
    price : Nat;
  };
  type Appointment = {
    id : Nat;
    timeSlot : Time.Time;
    service : Service;
    customerName : Text;
    contactInfo : Text;
    isBlockedSlot : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  module Appointment {
    public func compareByDate(appointment1 : Appointment, appointment2 : Appointment) : Order.Order {
      if (appointment1.timeSlot < appointment2.timeSlot) {
        #less;
      } else if (appointment1.timeSlot > appointment2.timeSlot) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  let services = Map.empty<Nat, Service>();
  let appointments = Map.empty<Nat, Appointment>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextAppointmentId = 1;
  var nextServiceId = 1;

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func addService(name : Text, price : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add services");
    };

    let service = {
      id = nextServiceId;
      name;
      price;
    };
    services.add(nextServiceId, service);
    nextServiceId += 1;
  };

  public query func getServices() : async [Service] {
    services.values().toArray();
  };

  public query func getAvailableSlots(date : Nat) : async [Time.Time] {
    let slots = Array.tabulate(12, func(i) { i + 8 });
    let dayStart = date * 86_400_000_000_000;
    let bookedSlots = appointments.values().toArray();

    slots.map<Nat, Time.Time>(
      func(hour) {
        let slotTime = dayStart + (hour * 3_600_000_000_000);
        let isBooked = bookedSlots.find(
          func(app) { app.timeSlot == slotTime }
        ) != null;
        if (isBooked) { 0 } else { slotTime };
      }
    ).filter<Time.Time>(func(time) { time != 0 });
  };

  public shared ({ caller }) func createAppointment(timeSlot : Time.Time, serviceId : Nat, customerName : Text, contactInfo : Text) : async Nat {
    let service = switch (services.get(serviceId)) {
      case (null) { Runtime.trap("Service not found") };
      case (?s) { s };
    };

    if (appointments.values().toArray().find(func(app) { app.timeSlot == timeSlot }) != null) {
      Runtime.trap("Time slot is already booked");
    };

    let appointment = {
      id = nextAppointmentId;
      timeSlot;
      service;
      customerName;
      contactInfo;
      isBlockedSlot = false;
    };

    appointments.add(nextAppointmentId, appointment);
    nextAppointmentId += 1;
    appointment.id;
  };

  public shared ({ caller }) func blockTimeSlot(timeSlot : Time.Time) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can block time slots");
    };

    if (appointments.values().toArray().find(func(app) { app.timeSlot == timeSlot }) != null) {
      Runtime.trap("Time slot is already booked");
    };

    let blocker = {
      id = nextAppointmentId;
      timeSlot;
      service = { id = 0; name = "Blocked Slot"; price = 0 };
      customerName = "";
      contactInfo = "";
      isBlockedSlot = true;
    };

    appointments.add(nextAppointmentId, blocker);
    nextAppointmentId += 1;
  };

  public shared ({ caller }) func cancelAppointment(appointmentId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can cancel appointments");
    };

    if (not appointments.containsKey(appointmentId)) {
      Runtime.trap("Appointment not found");
    };

    appointments.remove(appointmentId);
  };

  public query ({ caller }) func getAllAppointments() : async [Appointment] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all appointments");
    };
    appointments.values().toArray().sort(Appointment.compareByDate);
  };
};
