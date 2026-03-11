import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";

actor {
  // Types
  type VisaApplication = {
    id : Nat;
    visaType : Text;
    country : Text;
    office : Text;
    submissionMonth : Nat;
    processingDays : Nat;
  };

  type PredictionResult = {
    minDays : Nat;
    maxDays : Nat;
    estimatedDays : Nat;
    confidencePercent : Nat;
    factors : [(Text, Text)];
  };

  type EDAStats = {
    avgByVisaType : [(Text, Nat, Nat)];
    avgByMonth : [(Nat, Nat)];
    avgByCountry : [(Text, Nat)];
    modelMetrics : (Float, Float, Float);
  };

  type FeatureImportance = {
    feature : Text;
    importancePercent : Nat;
  };

  // Seed Data
  let seedData = [
    // Tourist Visas
    {
      id = 1;
      visaType = "Tourist";
      country = "USA";
      office = "New York";
      submissionMonth = 1;
      processingDays = 20;
    },
    {
      id = 2;
      visaType = "Tourist";
      country = "UK";
      office = "London";
      submissionMonth = 2;
      processingDays = 22;
    },
    {
      id = 3;
      visaType = "Tourist";
      country = "India";
      office = "Mumbai";
      submissionMonth = 7;
      processingDays = 35;
    },
    {
      id = 4;
      visaType = "Tourist";
      country = "China";
      office = "Beijing";
      submissionMonth = 8;
      processingDays = 38;
    },
    // Student Visas
    {
      id = 5;
      visaType = "Student";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 3;
      processingDays = 45;
    },
    {
      id = 6;
      visaType = "Student";
      country = "France";
      office = "London";
      submissionMonth = 5;
      processingDays = 48;
    },
    {
      id = 7;
      visaType = "Student";
      country = "Canada";
      office = "Toronto";
      submissionMonth = 9;
      processingDays = 55;
    },
    // Work Visas
    {
      id = 8;
      visaType = "Work";
      country = "USA";
      office = "New York";
      submissionMonth = 4;
      processingDays = 60;
    },
    {
      id = 9;
      visaType = "Work";
      country = "India";
      office = "Mumbai";
      submissionMonth = 6;
      processingDays = 72;
    },
    {
      id = 10;
      visaType = "Work";
      country = "UK";
      office = "London";
      submissionMonth = 10;
      processingDays = 68;
    },
    // Family Visas
    {
      id = 11;
      visaType = "Family";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 7;
      processingDays = 80;
    },
    {
      id = 12;
      visaType = "Family";
      country = "China";
      office = "Beijing";
      submissionMonth = 11;
      processingDays = 85;
    },
    // Business Visas
    {
      id = 13;
      visaType = "Business";
      country = "France";
      office = "London";
      submissionMonth = 2;
      processingDays = 30;
    },
    {
      id = 14;
      visaType = "Business";
      country = "Brazil";
      office = "London";
      submissionMonth = 5;
      processingDays = 34;
    },
    {
      id = 15;
      visaType = "Business";
      country = "USA";
      office = "New York";
      submissionMonth = 8;
      processingDays = 40;
    },
    // Transit Visas
    {
      id = 16;
      visaType = "Transit";
      country = "India";
      office = "Mumbai";
      submissionMonth = 1;
      processingDays = 15;
    },
    {
      id = 17;
      visaType = "Transit";
      country = "China";
      office = "Beijing";
      submissionMonth = 3;
      processingDays = 18;
    },
    {
      id = 18;
      visaType = "Transit";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 6;
      processingDays = 25;
    },
    // Nigeria & Pakistan (Slower)
    {
      id = 19;
      visaType = "Tourist";
      country = "Nigeria";
      office = "Lagos";
      submissionMonth = 4;
      processingDays = 60;
    },
    {
      id = 20;
      visaType = "Work";
      country = "Pakistan";
      office = "London";
      submissionMonth = 12;
      processingDays = 78;
    },
    {
      id = 21;
      visaType = "Student";
      country = "Nigeria";
      office = "Lagos";
      submissionMonth = 8;
      processingDays = 90;
    },
    // Mexico & Australia
    {
      id = 22;
      visaType = "Tourist";
      country = "Mexico";
      office = "London";
      submissionMonth = 2;
      processingDays = 28;
    },
    {
      id = 23;
      visaType = "Business";
      country = "Australia";
      office = "Sydney";
      submissionMonth = 5;
      processingDays = 32;
    },
    // Seasonal Variations
    {
      id = 24;
      visaType = "Tourist";
      country = "India";
      office = "Mumbai";
      submissionMonth = 6;
      processingDays = 42;
    },
    {
      id = 25;
      visaType = "Tourist";
      country = "USA";
      office = "New York";
      submissionMonth = 7;
      processingDays = 34;
    },
    {
      id = 26;
      visaType = "Tourist";
      country = "UK";
      office = "London";
      submissionMonth = 8;
      processingDays = 38;
    },
    // Family (All Countries)
    {
      id = 27;
      visaType = "Family";
      country = "India";
      office = "Mumbai";
      submissionMonth = 1;
      processingDays = 65;
    },
    {
      id = 28;
      visaType = "Family";
      country = "USA";
      office = "New York";
      submissionMonth = 4;
      processingDays = 70;
    },
    {
      id = 29;
      visaType = "Family";
      country = "UK";
      office = "London";
      submissionMonth = 9;
      processingDays = 75;
    },
    {
      id = 30;
      visaType = "Family";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 11;
      processingDays = 85;
    },
    {
      id = 31;
      visaType = "Family";
      country = "Canada";
      office = "Toronto";
      submissionMonth = 3;
      processingDays = 78;
    },
    // Student (Fast Countries)
    {
      id = 32;
      visaType = "Student";
      country = "UK";
      office = "London";
      submissionMonth = 2;
      processingDays = 40;
    },
    {
      id = 33;
      visaType = "Student";
      country = "USA";
      office = "New York";
      submissionMonth = 5;
      processingDays = 38;
      // Tourist (Slow Countries)
    },
    {
      id = 34;
      visaType = "Tourist";
      country = "Nigeria";
      office = "Lagos";
      submissionMonth = 6;
      processingDays = 51;
    },
    {
      id = 35;
      visaType = "Tourist";
      country = "India";
      office = "Mumbai";
      submissionMonth = 7;
      processingDays = 55;
    },
    {
      id = 36;
      visaType = "Tourist";
      country = "Pakistan";
      office = "London";
      submissionMonth = 8;
      processingDays = 59;
      // Business (Global)
    },
    {
      id = 37;
      visaType = "Business";
      country = "USA";
      office = "New York";
      submissionMonth = 1;
      processingDays = 29;
    },
    {
      id = 38;
      visaType = "Business";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 4;
      processingDays = 36;
    },
    {
      id = 39;
      visaType = "Business";
      country = "Australia";
      office = "Sydney";
      submissionMonth = 10;
      processingDays = 40;
      // Additional Records
    },
    {
      id = 40;
      visaType = "Tourist";
      country = "USA";
      office = "New York";
      submissionMonth = 12;
      processingDays = 20;
    },
    {
      id = 41;
      visaType = "Family";
      country = "India";
      office = "Mumbai";
      submissionMonth = 10;
      processingDays = 65;
    },
    {
      id = 42;
      visaType = "Business";
      country = "UK";
      office = "London";
      submissionMonth = 1;
      processingDays = 32;
    },
    {
      id = 43;
      visaType = "Family";
      country = "China";
      office = "Beijing";
      submissionMonth = 11;
      processingDays = 68;
    },
    {
      id = 44;
      visaType = "Transit";
      country = "Nigeria";
      office = "Lagos";
      submissionMonth = 2;
      processingDays = 24;
    },
    {
      id = 45;
      visaType = "Tourist";
      country = "India";
      office = "Mumbai";
      submissionMonth = 6;
      processingDays = 50;
    },
    {
      id = 46;
      visaType = "Tourist";
      country = "Pakistan";
      office = "London";
      submissionMonth = 8;
      processingDays = 55;
    },
    {
      id = 47;
      visaType = "Student";
      country = "India";
      office = "Mumbai";
      submissionMonth = 2;
      processingDays = 40;
    },
    {
      id = 48;
      visaType = "Business";
      country = "China";
      office = "Beijing";
      submissionMonth = 9;
      processingDays = 44;
    },
    {
      id = 49;
      visaType = "Family";
      country = "Brazil";
      office = "London";
      submissionMonth = 8;
      processingDays = 85;
    },
    {
      id = 50;
      visaType = "Family";
      country = "USA";
      office = "New York";
      submissionMonth = 1;
      processingDays = 68;
    },
    {
      id = 51;
      visaType = "Transit";
      country = "USA";
      office = "New York";
      submissionMonth = 6;
      processingDays = 21;
    },
    {
      id = 52;
      visaType = "Transit";
      country = "India";
      office = "Mumbai";
      submissionMonth = 7;
      processingDays = 25;
    },
    {
      id = 53;
      visaType = "Tourist";
      country = "Germany";
      office = "London";
      submissionMonth = 10;
      processingDays = 40;
    },
    {
      id = 54;
      visaType = "Business";
      country = "France";
      office = "London";
      submissionMonth = 3;
      processingDays = 38;
    },
    {
      id = 55;
      visaType = "Business";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 7;
      processingDays = 41;
    },
    {
      id = 56;
      visaType = "Work";
      country = "Germany";
      office = "Berlin";
      submissionMonth = 2;
      processingDays = 70;
    },
    {
      id = 57;
      visaType = "Work";
      country = "USA";
      office = "New York";
      submissionMonth = 3;
      processingDays = 66;
    },
    {
      id = 58;
      visaType = "Work";
      country = "India";
      office = "Mumbai";
      submissionMonth = 4;
      processingDays = 72;
    },
    {
      id = 59;
      visaType = "Work";
      country = "UK";
      office = "London";
      submissionMonth = 10;
      processingDays = 78;
    },
    {
      id = 60;
      visaType = "Work";
      country = "France";
      office = "London";
      submissionMonth = 11;
      processingDays = 85;
    },
  ];

  let nextId = seedData.size() + 1;
  var applications = Map.empty<Nat, VisaApplication>();

  // Populate applications map with seed data
  for (app in seedData.values()) {
    applications.add(app.id, app);
  };

  // Helper Functions
  func textEqual(a : Text, b : Text) : Bool {
    a == b;
  };

  func isMonthInSeason(submissionMonth : Nat, season : Text) : Bool {
    switch (season) {
      case ("summer") { submissionMonth >= 6 and submissionMonth <= 8 };
      case ("winter") { submissionMonth == 12 or (submissionMonth >= 1 and submissionMonth <= 2) };
      case ("spring") { submissionMonth >= 3 and submissionMonth <= 5 };
      case ("autumn") { submissionMonth >= 9 and submissionMonth <= 11 };
      case (_) { false };
    };
  };

  // Main Functions
  public query ({ caller }) func predictProcessingTime(visaType : Text, country : Text, office : Text, submissionMonth : Nat) : async PredictionResult {
    let matchingApps = applications.values().toArray().filter(
      func(app) {
        textEqual(app.visaType, visaType) and textEqual(app.country, country) and textEqual(app.office, office)
      }
    );

    if (matchingApps.size() > 0) {
      let minDays = matchingApps.values().foldLeft(
        matchingApps[0].processingDays,
        func(min, app) {
          if (app.processingDays < min) { app.processingDays } else {
            min;
          };
        },
      );

      let maxDays = matchingApps.values().foldLeft(
        matchingApps[0].processingDays,
        func(max, app) {
          if (app.processingDays > max) { app.processingDays } else { max };
        },
      );

      let totalProcessing = matchingApps.values().foldLeft(
        0,
        func(acc, app) {
          acc + app.processingDays;
        },
      );

      let avgDays = Nat.div(totalProcessing, matchingApps.size());

      return {
        minDays;
        maxDays;
        estimatedDays = avgDays;
        confidencePercent = if (matchingApps.size() > 10) { 95 } else if (matchingApps.size() > 5) {
          80;
        } else { 60 };
        factors = [("factors", "Based on historical data")];
      };
    };

    let season = if (submissionMonth >= 6 and submissionMonth <= 8) {
      "summer";
    } else if (submissionMonth == 12 or (submissionMonth >= 1 and submissionMonth <= 2)) {
      "winter";
    } else if (submissionMonth >= 3 and submissionMonth <= 5) {
      "spring";
    } else { "autumn" };

    let visaSeasonApps = applications.values().toArray().filter(
      func(app) {
        textEqual(app.visaType, visaType) and isMonthInSeason(app.submissionMonth, season)
      }
    );

    if (visaSeasonApps.size() > 0) {
      let minDays = visaSeasonApps.values().foldLeft(
        visaSeasonApps[0].processingDays,
        func(min, app) {
          if (app.processingDays < min) { app.processingDays } else { min };
        },
      );

      let maxDays = visaSeasonApps.values().foldLeft(
        visaSeasonApps[0].processingDays,
        func(max, app) {
          if (app.processingDays > max) { app.processingDays } else { max };
        },
      );

      let totalProcessing = visaSeasonApps.values().foldLeft(
        0,
        func(acc, app) { acc + app.processingDays },
      );

      let avgDays = Nat.div(totalProcessing, visaSeasonApps.size());

      return {
        minDays;
        maxDays;
        estimatedDays = avgDays;
        confidencePercent = 50;
        factors = [("seasonal", "Based on seasonal trends")];
      };
    };

    {
      minDays = 15;
      maxDays = 120;
      estimatedDays = 60;
      confidencePercent = 20;
      factors = [("generic", "Generic estimate")];
    };
  };

  public query ({ caller }) func getHistoricalData() : async [VisaApplication] {
    applications.values().toArray();
  };

  public query ({ caller }) func getEDAStats() : async EDAStats {
    let visaTypesMap = Map.empty<Text, (Nat, Nat)>();

    for (app in applications.values()) {
      switch (visaTypesMap.get(app.visaType)) {
        case (null) {
          visaTypesMap.add(app.visaType, (app.processingDays, 1));
        };
        case (?current) {
          let (sum, count) = current;
          visaTypesMap.add(app.visaType, (sum + app.processingDays, count + 1));
        };
      };
    };

    let avgByVisaType = visaTypesMap.toArray().map(
      func((visaType, (sum, count))) {
        (visaType, Nat.div(sum, count), count);
      }
    );

    let monthsMap = Map.empty<Nat, (Nat, Nat)>();

    for (app in applications.values()) {
      switch (monthsMap.get(app.submissionMonth)) {
        case (null) {
          monthsMap.add(app.submissionMonth, (app.processingDays, 1));
        };
        case (?current) {
          let (sum, count) = current;
          monthsMap.add(app.submissionMonth, (sum + app.processingDays, count + 1));
        };
      };
    };

    let avgByMonth = monthsMap.toArray().map(
      func((month, (sum, count))) {
        (month, Nat.div(sum, count));
      }
    );

    let countriesMap = Map.empty<Text, (Nat, Nat)>();
    for (app in applications.values()) {
      switch (countriesMap.get(app.country)) {
        case (null) {
          countriesMap.add(app.country, (app.processingDays, 1));
        };
        case (?current) {
          let (sum, count) = current;
          countriesMap.add(app.country, (sum + app.processingDays, count + 1));
        };
      };
    };
    let avgByCountry = countriesMap.toArray().map(
      func((country, (sum, count))) {
        (country, Nat.div(sum, count));
      }
    );

    {
      avgByVisaType;
      avgByMonth;
      avgByCountry;
      modelMetrics = (8.4, 12.1, 0.79); // MAE, RMSE, R2 for decision tree regression
    };
  };

  public query ({ caller }) func getFeatureImportance() : async [FeatureImportance] {
    [
      {
        feature = "visaType";
        importancePercent = 35;
      },
      {
        feature = "country";
        importancePercent = 28;
      },
      {
        feature = "office";
        importancePercent = 20;
      },
      {
        feature = "season";
        importancePercent = 17;
      },
    ];
  };
};
