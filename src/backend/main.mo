// Food Truck POS System backend
import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";



actor {
  type MenuItem = {
    name : Text;
    price : Float;
  };

  type OrderItem = {
    menuItem : MenuItem;
    quantity : Nat;
  };

  type Order = {
    items : [OrderItem];
    total : Float;
    timestamp : Time.Time;
  };

  module MenuItem {
    public func compare(a : MenuItem, b : MenuItem) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type SalesDay = {
    date : Text;
    totalSales : Float;
    orders : [Order];
  };

  // Menu and Orders
  let menu = Map.empty<Text, MenuItem>();
  let orders = List.empty<Order>();
  let salesHistory = List.empty<SalesDay>();

  var dailySales : Float = 0.0;
  var currentDay : Text = "";

  // Menu CRUD
  public shared ({ caller }) func addMenuItem(name : Text, price : Float) : async () {
    let item : MenuItem = { name; price };
    menu.add(name, item);
  };

  public query ({ caller }) func getMenu() : async [MenuItem] {
    menu.values().toArray().sort();
  };

  public shared ({ caller }) func updateMenuItem(name : Text, price : Float) : async () {
    switch (menu.get(name)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (_) {
        let item : MenuItem = { name; price };
        menu.add(name, item);
      };
    };
  };

  public shared ({ caller }) func deleteMenuItem(name : Text) : async () {
    switch (menu.get(name)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (_) { menu.remove(name) };
    };
  };

  // Order Processing
  public shared ({ caller }) func createOrder(items : [(Text, Nat)]) : async Float {
    let orderItems = List.empty<OrderItem>();
    var total : Float = 0.0;

    for ((name, quantity) in items.values()) {
      switch (menu.get(name)) {
        case (null) { Runtime.trap("Menu item not found: " # name) };
        case (?menuItem) {
          total += menuItem.price * quantity.toFloat();
          let orderItem : OrderItem = {
            menuItem;
            quantity;
          };
          orderItems.add(orderItem);
        };
      };
    };

    let order : Order = {
      items = orderItems.toArray();
      total;
      timestamp = Time.now();
    };

    orders.add(order);
    dailySales += total;
    total;
  };

  // Sales Tracking
  public query ({ caller }) func getDailySales() : async {
    totalSales : Float;
    orders : [Order];
  } {
    {
      totalSales = dailySales;
      orders = orders.toArray();
    };
  };

  public shared ({ caller }) func endDay() : async () {
    let salesDay : SalesDay = {
      date = currentDay;
      totalSales = dailySales;
      orders = orders.toArray();
    };

    salesHistory.add(salesDay);
    orders.clear();
    dailySales := 0.0;
  };

  public query ({ caller }) func getSalesHistory() : async [SalesDay] {
    salesHistory.toArray();
  };

  // Time Utilities
  public shared ({ caller }) func setCurrentDay(day : Text) : async () {
    currentDay := day;
  };
};

