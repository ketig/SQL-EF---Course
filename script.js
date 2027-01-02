const SYL = [
  {
    sec: "SQL — მონაცემთა ბაზები",
    items: [
      {
        id: "sql1",
        t: "მონაცემთა ბაზების თეორიის შესავალი",
        tp: [
          "რა არის მონაცემთა ბაზა და DBMS",
          "რელაციური მოდელი",
          "Primary / Foreign Key",
          "სასწავლო ბაზა TechShop",
        ],
      },
      {
        id: "sql2",
        t: "MS SQL ცხრილებთან მუშაობის საფუძვლები",
        tp: [
          "SQL Server და SSMS დაყენება",
          "მონაცემთა ტიპები",
          "CREATE / ALTER / DROP TABLE",
          "შეზღუდვები (constraints)",
        ],
      },
      {
        id: "sql3",
        t: "ქუერები: SELECT, INSERT, UPDATE, DELETE",
        tp: ["SELECT, WHERE, ORDER BY", "INSERT", "UPDATE", "DELETE"],
      },
      {
        id: "sql4",
        t: "ცხრილებს შორის რელაცია მონაცემთა ბაზებში",
        tp: [
          "One-to-one, one-to-many, many-to-many",
          "INNER / LEFT / RIGHT JOIN",
          "ER დიაგრამები",
        ],
      },
      {
        id: "sql5",
        t: "აგრეგაციის ფუნქციები, SubQueries",
        tp: [
          "COUNT, SUM, AVG, MIN, MAX",
          "GROUP BY და HAVING",
          "ქვექუერები (subqueries)",
        ],
      },
      {
        id: "sql6",
        t: "საკურსო პროექტი (SQL)",
        tp: ["პროექტის მოთხოვნები", "ბაზის დაპროექტება", "ქუერების ნაკრები"],
      },
    ],
  },
  {
    sec: "Entity Framework Core",
    items: [
      {
        id: "ef1",
        t: "შესავალი Entity Framework Core",
        tp: [
          "რა არის ORM და EF Core",
          "მახასიათებლები და უპირატესობები",
          "შექმნის ისტორია",
          "პროვაიდერები (SQL Server, SQLite)",
          "EF Core პროექტის შექმნა",
        ],
      },
      {
        id: "ef2",
        t: "მონაცემთა ბაზის მოდელების შექმნა",
        tp: [
          "ცხრილები C# კლასებში",
          "Property-ების კონფიგურაცია",
          "One-to-one, one-to-many, many-to-many",
        ],
      },
      {
        id: "ef3",
        t: "CRUD ოპერაციები EF Core-ში",
        tp: [
          "LINQ: ფილტრაცია და დახარისხება",
          "ობიექტების დამატება",
          "განახლება",
          "წაშლა",
        ],
      },
      {
        id: "ef4",
        t: "Entity Framework მიგრაციები",
        tp: [
          "მიგრაციების მნიშვნელობა",
          "Add-Migration / Update-Database (CLI და PMC)",
          "სქემის ცვლილებები",
          "Seed data",
        ],
      },
      {
        id: "ef5",
        t: "რთული ქუერები EF Core-ში",
        tp: ["Join, GroupBy, აგრეგაცია", "Eager და Lazy loading", "Raw SQL"],
      },
      {
        id: "ef6",
        t: "საკურსო პროექტი (EF Core)",
        tp: ["პროექტის მოთხოვნები", "არქიტექტურა", "დაცვა და შეფასება"],
      },
    ],
  },
];
const Q = (q, o, a, e) => ({ q, o, a, e });
const L = {
  sql1: [
    {
      h: "რა არის მონაცემთა ბაზა?",
      b: [
        "მონაცემთა ორგანიზებული კრებული",
        "DBMS მართავს შენახვას, წვდომას და უსაფრთხოებას",
        "მაგალითები: SQL Server, PostgreSQL, SQLite",
      ],
    },
    {
      h: "რელაციური მოდელი",
      b: [
        "ცხრილი = სტრიქონები (rows) + სვეტები (columns)",
        "Primary Key ცალსახად განსაზღვრავს სტრიქონს",
        "Foreign Key აკავშირებს ცხრილებს",
      ],
      c: "CREATE TABLE Customers (\n  Id INT PRIMARY KEY,\n  Name NVARCHAR(100) NOT NULL\n);",
    },
    {
      q: Q(
        "რა ფუნქცია აქვს Primary Key-ს?",
        [
          "სვეტის დაშიფვრა",
          "სტრიქონის ცალსახად იდენტიფიცირება",
          "ორი ბაზის გაერთიანება",
        ],
        1,
        "Primary Key უნიკალურია და არ შეიძლება იყოს NULL.",
      ),
    },
    {
      h: "სასწავლო ბაზა: TechShop",
      b: [
        "Customers — მომხმარებლები",
        "Products — პროდუქტები",
        "Orders — შეკვეთები (Customers-თან კავშირით)",
        "იგივე ბაზას გამოვიყენებთ SQL-სა და EF Core-ში",
      ],
    },
    {
      q: Q(
        "რომელი სვეტი იქნება Foreign Key ცხრილში Orders?",
        ["Orders.Id", "Orders.CustomerId", "Customers.Name"],
        1,
        "CustomerId მიუთითებს Customers.Id-ზე.",
      ),
    },
  ],
  sql3: [
    {
      h: "SELECT",
      b: ["ირჩევს სვეტებს ცხრილიდან", "WHERE ფილტრავს, ORDER BY ალაგებს"],
      c: "SELECT TOP 5 Name, Price\nFROM Products\nWHERE Price > 100\nORDER BY Price DESC;",
    },
    {
      h: "INSERT / UPDATE / DELETE",
      b: [
        "INSERT ამატებს ახალ სტრიქონს",
        "UPDATE ცვლის არსებულს",
        "DELETE შლის — ყოველთვის გამოიყენე WHERE!",
      ],
      c: "UPDATE Products\nSET Price = Price * 1.1\nWHERE Id = 7;",
    },
    {
      q: Q(
        "რა მოხდება, თუ DELETE-ს WHERE არ დაუწერ?",
        [
          "არაფერი",
          "წაიშლება ცხრილის ყველა სტრიქონი",
          "მხოლოდ პირველი სტრიქონი",
        ],
        1,
        "WHERE-ის გარეშე ოპერაცია ეხება მთელ ცხრილს.",
      ),
    },
  ],
  ef1: [
    {
      h: "რა არის ORM?",
      b: [
        "Object-Relational Mapping: ცხრილები ↔ C# კლასები",
        "EF Core წერს SQL-ს შენს მაგივრად",
        "LINQ ქუერები ითარგმნება SQL-ად",
      ],
    },
    {
      h: "პირველი DbContext",
      b: ["DbSet<T> = ცხრილი", "DbContext = სესია ბაზასთან"],
      c: 'public class ShopContext : DbContext\n{\n  public DbSet<Product> Products => Set<Product>();\n  protected override void OnConfiguring(DbContextOptionsBuilder o)\n    => o.UseSqlServer("...connection string...");\n}',
    },
    {
      q: Q(
        "რას წარმოადგენს DbSet<Product>?",
        ["ცხრილს Products", "კავშირის სტრიქონს", "მიგრაციას"],
        0,
        "DbSet ასახავს ბაზის ცხრილს C# კოდში.",
      ),
    },
  ],
};
const TK = (k, h, s) => ({ t: { k, h, s } });
L.ef1 = [
  {
    h: "EF Core: დღევანდელი გეგმა",
    b: [
      "რა არის ORM და რატომ გვჭირდება",
      "EF Core: მახასიათებლები, უპირატესობები, ისტორია",
      "დაყენება და პროვაიდერები (SQL Server, SQLite)",
      "SQL Server-ის ინსტალაცია",
      "პრაქტიკა: პირველი EF Core პროექტი",
    ],
  },
  {
    h: "რა არის ORM?",
    b: [
      "Object-Relational Mapper — მთარგმნელი C# ობიექტებსა და ცხრილებს შორის",
      "კლასი ↔ ცხრილი, Property ↔ სვეტი, ობიექტი ↔ სტრიქონი",
      "ამცირებს ხელით დაწერილ SQL-ს და ამარტივებს CRUD-ს",
    ],
  },
  {
    h: "იგივე ამოცანა ორი გზით",
    b: ["ხელით SQL ADO.NET-ით vs EF Core"],
    c: `// ADO.NET
var cmd = new SqlCommand("SELECT Id, Name FROM Products WHERE Price > @p", conn);
cmd.Parameters.AddWithValue("@p", 100);
var reader = cmd.ExecuteReader(); // + ხელით წაკითხვა და mapping

// EF Core
var items = db.Products.Where(p => p.Price > 100).ToList();`,
  },
  {
    h: "რა არის EF Core?",
    b: [
      "Microsoft-ის ORM .NET აპლიკაციებისთვის",
      "მსუბუქი, გაფართოებადი, open-source",
      "Cross-platform: Windows, Linux, macOS",
      "პროვაიდერები: SQL Server, SQLite, PostgreSQL, MySQL და სხვა",
    ],
  },
  {
    h: "მთავარი მახასიათებლები",
    b: [
      "LINQ ინტეგრაცია: C# ქუერი ითარგმნება SQL-ად",
      "Change Tracking: ინახავს მხოლოდ შეცვლილს",
      "Code-First Migrations: სქემა კოდიდან ვერსიონირდება",
      "Async ოპერაციები (SaveChangesAsync, ToListAsync)",
    ],
  },
  {
    h: "უპირატესობები და ფასი",
    b: [
      "სწრაფი დამუშავება — ნაკლები boilerplate",
      "Compile-time შემოწმება — strongly-typed მოდელები",
      "მასშტაბირება — async მხარდაჭერა",
      "ღია კოდი და აქტიური განვითარება",
      "ფასი: რთულ ქუერებზე SQL უნდა გესმოდეს, ამიტომ SQL ნაწილი გვაქვს პირველად",
    ],
  },
  {
    h: "EF-ის ისტორია",
    b: [
      "EF6 — მხოლოდ .NET Framework და Windows",
      "2016 — EF Core 1.0: სრული გადაწერა, cross-platform",
      "2017 — EF Core 2.0: მწიფე, production-ready ვერსია",
      "მომდევნო წლები — ყოველ .NET ვერსიასთან ახალი EF Core (მაგ. 6, 8 — LTS)",
    ],
  },
  {
    q: Q(
      "რას აკეთებს ORM?",
      [
        "ამუშავებს ბაზის სერვერს",
        "აკავშირებს C# ობიექტებს ბაზის ცხრილებთან",
        "წერს UI-ს",
      ],
      1,
      "ORM ობიექტებსა და რელაციურ ცხრილებს შორის თარგმნის.",
    ),
  },
  {
    h: "პროექტის შექმნა და პაკეტები",
    b: [
      "კონსოლის პროექტი + სამი NuGet პაკეტი",
      "Tools პაკეტი საჭიროა მიგრაციებისთვის",
    ],
    c: `dotnet new console -n EFCoreDemo
cd EFCoreDemo
dotnet add package Microsoft.EntityFrameworkCore
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools`,
  },
  {
    h: "პროვაიდერის კონფიგურაცია",
    b: [
      "SQL Server — სამუშაო გარემოსთვის",
      "SQLite — მსუბუქი, ფაილზე დაფუძნებული, სწავლისთვის იდეალური",
      "DbContext იგივეა, იცვლება მხოლოდ Use...()",
    ],
    c: `// SQL Server
options.UseSqlServer("Server=localhost;Database=MyDb;Trusted_Connection=true;TrustServerCertificate=true;");

// SQLite (პაკეტი: ...EntityFrameworkCore.Sqlite)
options.UseSqlite("Data Source=myapp.db");`,
  },
  {
    h: "პირველი Entity და DbContext",
    b: [
      "Entity — ჩვეულებრივი C# კლასი",
      "DbSet&lt;T&gt; = ცხრილი, DbContext = სესია ბაზასთან",
    ],
    c: `public class Product
{
  public int Id { get; set; }
  public string Name { get; set; } = "";
  public decimal Price { get; set; }
}

public class ShopContext : DbContext
{
  public DbSet<Product> Products => Set<Product>();
  protected override void OnConfiguring(DbContextOptionsBuilder o)
    => o.UseSqlite("Data Source=shop.db");
}`,
  },
  {
    h: "გამოიცანი SQL",
    b: [
      "რა SQL-ს გენერირებს EF ამ LINQ-დან?",
      "Where(p => p.Price > 100).OrderBy(p => p.Name)",
    ],
    c: `SELECT [p].[Id], [p].[Name], [p].[Price]
FROM [Products] AS [p]
WHERE [p].[Price] > 100.0
ORDER BY [p].[Name]`,
  },
  {
    h: "SQL Server-ის ინსტალაცია",
    b: [
      "ჩამოტვირთე SQL Server Developer (უფასო) ან გამოიყენე LocalDB",
      "დააყენე SQL Server Management Studio (SSMS) ან Azure Data Studio",
      "გადაამოწმე კავშირი: Server = localhost ან (localdb)\\MSSQLLocalDB",
      "თუ სერტიფიკატის შეცდომაა, connection string-ში დაამატე TrustServerCertificate=true",
    ],
  },
  {
    q: Q(
      "რომელი პაკეტი სჭირდება SQL Server-თან სამუშაოდ?",
      [
        "Microsoft.EntityFrameworkCore.Sqlite",
        "Microsoft.EntityFrameworkCore.SqlServer",
        "Newtonsoft.Json",
      ],
      1,
      "SqlServer პროვაიდერი იძლევა UseSqlServer()-ს.",
    ),
  },
  {
    q: Q(
      "რა იცვლება პროვაიდერის შეცვლისას SQLite-დან SQL Server-ზე?",
      ["მთელი მოდელი", "მხოლოდ პაკეტი და Use...() ხაზი", "არაფერი"],
      1,
      "მოდელი და LINQ იგივე რჩება.",
    ),
  },
  TK("კლასში (≈45 წთ)", "პირველი EF Core აპლიკაცია SQLite-ით", [
    "შექმენი კონსოლის პროექტი <code>EFCoreDemo</code> და დაამატე 3 EF პაკეტი (SqlServer-ის მაგივრად Sqlite)",
    "შექმენი <code>Product</code> კლასი: Id, Name, Price",
    "შექმენი <code>ShopContext</code> და დააკავშირე shop.db-სთან",
    "Program.cs-ში: <code>db.Database.EnsureCreated()</code>, დაამატე 2 პროდუქტი, <code>SaveChanges()</code>",
    "წაიკითხე პროდუქტები <code>ToList()</code>-ით და დაბეჭდე კონსოლში",
    "გახსენი shop.db DB Browser for SQLite-ში და დაადასტურე ცხრილი",
    "ბონუსი: გადართე UseSqlServer-ზე და გაუშვი LocalDB-ზე",
  ]),
  TK("საშინაო", "TechShop-ის საფუძველი SQL Server-ზე", [
    "დააყენე SQL Server Developer და SSMS, გამოაგზავნე screenshot წარმატებული კავშირისა",
    "შექმენი ახალი პროექტი <b>TechShop</b> კლასებით <code>Customer</code> (Id, Name, Email) და <code>Product</code> (Id, Name, Price)",
    "შექმენი <code>TechShopContext</code> UseSqlServer-ით და EnsureCreated-ით; ჩაწერე 5 პროდუქტი",
    "ჩართე <code>.LogTo(Console.WriteLine)</code> და ჩააკოპირე გენერირებული 2 SQL ბრძანება README-ში",
    "5–6 წინადადებით დაწერე: რა უპირატესობა და რა რისკი აქვს ORM-ს",
    'წაიკითხე <a href="https://learn.microsoft.com/en-us/ef/core/" target="_blank" rel="noopener">EF Core დოკუმენტაცია</a> (Overview) და ჩამოწერე 3 კითხვა',
    "ატვირთე GitHub-ზე და გამოაგზავნე ბმული",
  ]),
];
L.ef2 = [
  {
    h: "მონაცემთა ბაზის მოდელების შექმნა",
    b: [
      "C# კლასები → ცხრილები (mapping)",
      "Property-ების კონფიგურაცია: ტიპები, შეზღუდვები",
      "ურთიერთობები: one-to-one, one-to-many, many-to-many",
      "პრაქტიკა: CinemaBookingSystem",
    ],
  },
  {
    h: "კლასი → ცხრილი: კონვენციები",
    b: [
      "<b>DbSet</b>-ის სახელი = ცხრილის სახელი",
      "<b>Id</b> ან <b>კლასისსახელიId</b> = Primary Key",
      "string → nvarchar(max), string? → NULL",
      "int, decimal, DateTime → შესაბამისი SQL ტიპები",
    ],
    c: `public class Product
{
  public int Id { get; set; }              // PK
  public string Name { get; set; } = "";    // NOT NULL
  public string? Note { get; set; }        // NULL
  public decimal Price { get; set; }
}`,
  },
  {
    h: "კონფიგურაცია: Data Annotations",
    b: [
      "ატრიბუტები პირდაპირ კლასზე",
      "მარტივი და თვალსაჩინო, მაგრამ ვერ აკეთებს ყველაფერს (მაგ. unique index)",
    ],
    c: `[Table("Movies")]
public class Movie
{
  [Key] public int Id { get; set; }
  [Required, MaxLength(200)]
  public string Title { get; set; } = "";
  [Column(TypeName = "decimal(8,2)")]
  public decimal Rating { get; set; }
  [NotMapped] public string Display => Title;
}`,
  },
  {
    h: "კონფიგურაცია: Fluent API",
    b: [
      "OnModelCreating-ში, კლასი რჩება სუფთა",
      "უფრო მძლავრია: Index, composite key, conversion, ურთიერთობები",
      "Fluent API-ს აქვს უპირატესობა Annotation-თან კონფლიქტში",
    ],
    c: `protected override void OnModelCreating(ModelBuilder mb)
{
  mb.Entity<Hall>(e =>
  {
    e.HasIndex(h => h.HallNumber).IsUnique();
    e.Property(h => h.TotalSeats).IsRequired();
  });
  mb.Entity<Movie>()
    .Property(m => m.Genre).HasConversion<string>();
}`,
  },
  {
    h: "Enum და მონაცემთა ტიპები",
    b: [
      "enum ინახება int-ად (ნაგულისხმევად)",
      "HasConversion&lt;string&gt;() — ბაზაში იწერება ტექსტი, უფრო წასაკითხია",
      "decimal-ისთვის მიუთითე სიზუსტე: decimal(18,2)",
      "DateOnly / TimeOnly — თარიღი და დრო ცალ-ცალკე (მაგ. ShowDate, ShowTime)",
    ],
  },
  {
    q: Q(
      "როგორ გავხადოთ HallNumber უნიკალური?",
      [
        "[Unique] ატრიბუტით",
        "HasIndex(...).IsUnique() Fluent API-ით",
        "IsRequired()-ით",
      ],
      1,
      "უნიკალურობა ინდექსით განისაზღვრება.",
    ),
  },
  {
    h: "ურთიერთობის ტერმინები",
    b: [
      "<b>Principal</b> — მთავარი ცხრილი (Movie), <b>Dependent</b> — დამოკიდებული (Showing)",
      "<b>Foreign Key</b> ინახება dependent მხარეს (Showing.MovieId)",
      "<b>Navigation property</b>: reference (Movie Movie) ან collection (ICollection&lt;Showing&gt;)",
      "Required FK → cascade delete ნაგულისხმევად",
    ],
  },
  {
    h: "One-to-Many: Movie → Showing",
    b: ["ერთ ფილმს ბევრი სეანსი აქვს", 'FK ყოველთვის "ბევრის" მხარესაა'],
    c: `public class Movie
{
  public int Id { get; set; }
  public List<Showing> Showings { get; set; } = new();
}
public class Showing
{
  public int Id { get; set; }
  public int MovieId { get; set; }      // FK
  public Movie Movie { get; set; } = null!;
}`,
  },
  {
    h: "One-to-One",
    b: [
      "ერთი User — ერთი Profile",
      "FK უნდა მიუთითო აშკარად: რომელი მხარეა dependent",
    ],
    c: `public class User { public int Id { get; set; } public Profile? Profile { get; set; } }
public class Profile { public int Id { get; set; } public int UserId { get; set; } public User User { get; set; } = null!; }

mb.Entity<User>()
  .HasOne(u => u.Profile).WithOne(p => p.User)
  .HasForeignKey<Profile>(p => p.UserId);`,
  },
  {
    h: "Many-to-Many",
    b: [
      "EF Core 5+: ავტომატური join ცხრილი (skip navigation)",
      "თუ join-ს დამატებითი სვეტი სჭირდება (Quantity), შექმენი <b>explicit join entity</b>",
      "Reservation ↔ MenuItem → OrderItem (Quantity)",
    ],
    c: `public class OrderItem
{
  public int Id { get; set; }
  public int Quantity { get; set; }
  public int ReservationId { get; set; }
  public Reservation Reservation { get; set; } = null!;
  public int MenuItemId { get; set; }
  public MenuItem MenuItem { get; set; } = null!;
}`,
  },
  {
    q: Q(
      "One-to-many ურთიერთობაში Foreign Key სად ინახება?",
      ['"ერთის" მხარეს', '"ბევრის" მხარეს', "ცალკე ბაზაში"],
      1,
      "Showing-ს აქვს MovieId, ამიტომ FK dependent მხარეა.",
    ),
  },
  {
    q: Q(
      "როდის გვჭირდება explicit join entity?",
      [
        "როცა ცხრილები ბევრია",
        "როცა join ცხრილს დამატებითი მონაცემი აქვს (Quantity)",
        "არასდროს",
      ],
      1,
      "Quantity-ს ავტომატური skip navigation ვერ ინახავს.",
    ),
  },
  {
    h: "Seed Data (HasData)",
    b: [
      "საწყისი მონაცემები OnModelCreating-ში",
      "Id-ები აუცილებლად ხელით უნდა მიუთითო",
      "FK-ებიც მიუთითე მნიშვნელობით (MovieId = 1)",
      "მიგრაციებს დეტალურად ლექცია 4-ში განვიხილავთ",
    ],
    c: `mb.Entity<Movie>().HasData(
  new Movie { Id = 1, Title = "Inception", Genre = Genre.SciFi },
  new Movie { Id = 2, Title = "Joker", Genre = Genre.Drama });

// dotnet ef migrations add InitialCreate
// dotnet ef database update`,
  },
  TK("კლასში", "CinemaBookingSystem", [
    "<b>Movie</b>: Id, Title, Director, Duration (წუთები), ReleaseYear, Genre (enum: Action, Drama, Comedy, Horror, SciFi)",
    "<b>Hall</b>: Id, HallNumber (უნიკალური), TotalSeats, IsIMAX",
    "<b>Showing</b>: Id, ShowDate, ShowTime, TicketPrice",
    "<b>Ticket</b>: Id, SeatNumber, PurchaseDate, CustomerName, CustomerPhone",
    "One-to-Many: Movie → Showing, Hall → Showing, Showing → Ticket",
    "მიგრაცია: <code>dotnet ef migrations add InitialCreate</code> და <code>dotnet ef database update</code>",
    "OnModelCreating-ში Seed: მინ. 3 ფილმი, 2 დარბაზი, 4 სეანსი, 5 ბილეთი",
  ]),
  TK("საშინაო", "რესტორნის მართვის სისტემა", [
    "<b>MenuItem</b>: Id, Name, Description, Price, Category (enum: Appetizer, MainCourse, Dessert, Beverage), IsAvailable",
    "<b>Table</b>: Id, TableNumber (უნიკალური), Capacity, Location, Status (enum: Available, Occupied, Reserved)",
    "<b>Waiter</b>: Id, FirstName, LastName, PhoneNumber, Email (უნიკალური), HireDate",
    "<b>Reservation</b>: Id, CustomerName, CustomerPhone, ReservationDate, NumberOfGuests, SpecialRequests, Status (enum: Confirmed, Cancelled, Completed)",
    "One-to-Many: Table → Reservation, Waiter → Reservation",
    "Many-to-Many: Reservation ↔ MenuItem, junction ცხრილი <b>OrderItem</b> (Id, Quantity)",
    "მიგრაცია InitialCreate + database update",
    "Seed: მინ. 4 მაგიდა, 3 მიმტანი, 8 კერძი (სხვადასხვა კატეგორია), 3 რეზერვაცია შესაბამისი OrderItem-ებით",
    'წაიკითხე: <a href="https://learn.microsoft.com/en-us/ef/core/modeling/entity-properties" target="_blank" rel="noopener">Entity Properties</a>; ატვირთე GitHub-ზე და გამოაგზავნე ბმული',
  ]),
];
L.sql6 = [
  {
    h: "საკურსო პროექტი: SQL ნაწილი",
    b: [
      "შექმენით ყოვლისმომცველი ბაზა MS SQL Server-ში",
      "ეს ბაზა მეორე ნაწილში (EF Core) გამოგადგებათ",
      "თემა თქვენი არჩევით (მაღაზია, კლინიკა, ბიბლიოთეკა...) — შეათანხმეთ ლექტორთან",
      "მონაცემების გენერირებისთვის შეგიძლიათ AI ხელსაწყოები გამოიყენოთ",
      "შეფასება: 40 ქულა (შემოთავაზება)",
    ],
  },
  TK("1. სქემის დიზაინი", "რელაციური ბაზა", [
    "მინიმუმ 10 ცხრილი",
    "მინიმუმ 2 <b>one-to-many</b> ურთიერთობა",
    "მინიმუმ 1 <b>one-to-one</b> ურთიერთობა (გამოგვადგება EF ნაწილში)",
    "მინიმუმ 1 <b>many-to-many</b> junction table-ით",
    "სწორი Primary Key და Foreign Key ყველა ცხრილში",
    "შეზღუდვები: მინ. თითო NOT NULL, UNIQUE, CHECK და DEFAULT",
  ]),
  TK("2. მონაცემები", "რეალისტური ნიმუშები", [
    "მინიმუმ 15–20 ჩანაწერი თითო ცხრილში",
    "გენერირებისთვის გამოიყენეთ AI (ChatGPT, Claude...), prompt ჩაწერეთ დოკუმენტაციაში",
    "გადაამოწმეთ AI-ს შედეგი: მონაცემები უნდა შეესაბამებოდეს თემას",
    "რეფერენციული მთლიანობა: FK-ები ვალიდური, INSERT-ები სწორი თანმიმდევრობით",
  ]),
  TK("3. Query-ები", "SQL ქუერები", [
    "<b>JOIN</b> (მინ. 3): ერთი INNER JOIN, ერთი LEFT/RIGHT JOIN, ერთი 3+ ცხრილის შეერთებით",
    "<b>აგრეგაცია</b> (მინ. 2): GROUP BY + COUNT/SUM/AVG/MIN/MAX, ერთში HAVING",
    "<b>Subquery</b> (მინ. 2)",
    "<b>DML</b>: მინ. თითო INSERT, UPDATE, DELETE (WHERE-ით)",
  ]),
  TK("4. წარდგენა", "SQL ნაწილის ჩაბარება", [
    ".sql ფაილი: CREATE DATABASE/TABLE, INSERT-ები, ყველა query კომენტარით",
    "სკრიპტი უნდა გაეშვას ცარიელ სერვერზე თავიდან ბოლომდე უშეცდომოდ",
    "დოკუმენტაცია (PDF/Word): ER დიაგრამა",
    "ბაზის მიზნის მოკლე აღწერა",
    "თითოეული query-ის მიზნის ახსნა",
  ]),
  {
    h: "შეფასება: SQL ნაწილი (40 ქულა)",
    b: [
      "სქემა და შეზღუდვები — 10",
      "მონაცემები და მთლიანობა — 5",
      "JOIN query-ები — 10",
      "აგრეგაცია, Subquery და DML — 10",
      "დოკუმენტაცია და ER დიაგრამა — 5",
    ],
  },
];
L.ef6 = [
  {
    h: "საკურსო პროექტი: EF Core ნაწილი",
    b: [
      "იგივე ბაზას ვაკავშირებთ .NET აპლიკაციასთან",
      "Console აპლიკაცია, Database-First მიდგომა",
      "SQL ნაწილის query-ებს გადავწერთ LINQ-ად",
      "შეფასება: 60 ქულა (შემოთავაზება)",
    ],
  },
  TK("1. პროექტის დაყენება", "EF Core პროექტი", [
    "შექმენით .NET Console აპლიკაცია",
    "დააინსტალირეთ EF Core პაკეტები (SqlServer, Tools, Design)",
    "Connection string მიუთითეთ თქვენს ბაზაზე; პაროლი არ ატვირთოთ GitHub-ზე",
    "შექმენით DbContext",
  ]),
  {
    h: "2. Database-First: მოდელის დამეპვა",
    b: [
      "ბაზიდან კლასების გენერირება scaffold-ით, შემდეგ გადახედეთ და გაასუფთავეთ (ხელით წერაც დასაშვებია)",
      "Data Annotations ან Fluent API: PK/FK, Required და MaxLength",
      "ყველა ურთიერთობა: one-to-one, one-to-many, many-to-many",
      "ცხრილის/სვეტის სახელები, თუ განსხვავდება კონვენციისგან",
    ],
    c: `dotnet ef dbcontext scaffold "Server=localhost;Database=MyDb;Trusted_Connection=true;TrustServerCertificate=true" Microsoft.EntityFrameworkCore.SqlServer --output-dir Models`,
  },
  TK("3. CRUD", "CRUD ოპერაციები", [
    "<b>Create</b>: ახალი ჩანაწერები მინიმუმ 3 სხვადასხვა ცხრილში",
    "<b>Read</b>: ფილტრაცია და დახარისხება",
    "<b>Update</b>: არსებული ჩანაწერის შეცვლა",
    "<b>Delete</b>: წაშლა, FK შეზღუდვების გათვალისწინებით",
  ]),
  TK("4. LINQ", "SQL → LINQ", [
    "JOIN query-ები: navigation property ან explicit join",
    "აგრეგაცია: GroupBy, Count, Sum და სხვა",
    "Subquery-ები LINQ ექვივალენტად",
    "შედეგი უნდა ემთხვეოდეს SQL query-ის შედეგს; გენერირებული SQL ნახეთ <code>LogTo</code>-ით",
  ]),
  TK("5. დამატებითი ფუნქციები", "აირჩიეთ მინიმუმ 2", [
    "Migration (სავალდებულო): ახალი სვეტი ან ცხრილი",
    "Seed data OnModelCreating-ში",
    "Eager loading: Include / ThenInclude",
    "Raw SQL: FromSqlRaw",
    "არსებულ ბაზაზე პირველი მიგრაცია ცხრილების თავიდან შექმნას ცდილობს: InitialCreate-ის Up/Down გაასუფთავეთ (baseline), შემდეგ დაამატეთ ახალი ცვლილება",
  ]),
  TK("6. წარდგენა", "EF Core ნაწილის ჩაბარება", [
    "სრული Solution GitHub-ზე (.gitignore: bin/obj)",
    "Entity კლასები, DbContext, CRUD, LINQ მაგალითები",
    "README.md: როგორ გაეშვას, connection string-ის ინსტრუქცია, ფუნქციების სია",
    "Migrations ფოლდერი",
    "დაცვა: 5–7 წუთიანი პრეზენტაცია",
  ]),
  {
    h: "შეფასება: EF Core ნაწილი (60 ქულა)",
    b: [
      "მოდელი და ურთიერთობები — 10",
      "CRUD — 15",
      "LINQ query-ები — 15",
      "დამატებითი ფუნქციები — 10",
      "README და სტრუქტურა — 5",
      "დაცვა — 5",
    ],
  },
];
L.ef3 = [
  {
    h: "CRUD ოპერაციები EF Core-ში",
    b: [
      "Scaffold: არსებული ბაზიდან მოდელების გენერირება",
      "Read: LINQ ფილტრაცია, დახარისხება, პროექცია",
      "Create / Update / Delete და SaveChanges",
      "პრაქტიკა: CinemaBookingSystem",
    ],
  },
  {
    h: "Scaffold (Database-First)",
    b: [
      "არსებული ბაზიდან გენერირდება კლასები და DbContext",
      "შემდეგ გადახედე და გაასუფთავე: სახელები, ურთიერთობები",
      "სწორი პარამეტრი: -DataAnnotations (მრავლობითი რიცხვით)",
    ],
    c: `// Package Manager Console
Scaffold-DbContext "Server=localhost;Database=CinemaDb;Trusted_Connection=True;TrustServerCertificate=True" Microsoft.EntityFrameworkCore.SqlServer -ContextDir Data -OutputDir Models -DataAnnotations

// dotnet CLI
dotnet ef dbcontext scaffold "<connection>" Microsoft.EntityFrameworkCore.SqlServer --context-dir Data --output-dir Models --data-annotations`,
  },
  {
    h: "DbContext-ის მოქმედება",
    b: [
      "DbContext მოკლე სიცოცხლის ობიექტია: ერთი ოპერაცია — ერთი context",
      "using-ით ვათავისუფლებთ რესურსებს (Dispose)",
      "ყველა ოპერაცია async: ToListAsync, SaveChangesAsync",
    ],
    c: `public async Task<List<Movie>> GetAllAsync()
{
  await using var db = new CinemaDbContext();
  return await db.Movies.ToListAsync();
}`,
  },
  {
    h: "Read: ფილტრაცია, დახარისხება, პროექცია",
    b: [
      "<b>Where</b> — ფილტრი; <b>OrderBy / ThenBy</b> — დახარისხება",
      "<b>Select</b> — პროექცია: მხოლოდ საჭირო სვეტები",
      "<b>FirstOrDefault, Find, Any, Count</b> — ერთი ჩანაწერი ან შემოწმება",
    ],
    c: `var films = await db.Movies
  .Where(m => m.Genre == Genre.SciFi && m.ReleaseYear >= 2000)
  .OrderByDescending(m => m.ReleaseYear).ThenBy(m => m.Title)
  .Select(m => new { m.Title, m.Duration })
  .ToListAsync();

var one = await db.Movies.FirstOrDefaultAsync(m => m.Id == 5);`,
  },
  {
    h: "Method vs Query Syntax",
    b: [
      "ორივე ერთსა და იმავე SQL-ს იძლევა",
      "Method syntax უფრო გავრცელებულია, Query syntax — SQL-ს ჰგავს",
    ],
    c: `// Method
var a = db.Movies.Where(m => m.Duration > 120).OrderBy(m => m.Title);

// Query
var b = from m in db.Movies
        where m.Duration > 120
        orderby m.Title
        select m;`,
  },
  {
    h: "გადავადებული შესრულება (deferred execution)",
    b: [
      "LINQ ქუერი სრულდება მხოლოდ ToList/First/Count და მსგავსი მეთოდების გამოძახებისას (მანამდე ის IQueryable-ია)",
      "AsNoTracking() — მხოლოდ წასაკითხი ქუერიებისთვის, უფრო სწრაფია",
      "Include(...) — დაკავშირებული ენთითების ჩატვირთვა",
    ],
    c: `var q = db.Showings.Where(s => s.TicketPrice < 20);  // არ ისრულება!
q = q.OrderBy(s => s.ShowDate);                      // კიდევ არ
var list = await q.Include(s => s.Movie).Include(s => s.Hall)
  .AsNoTracking().ToListAsync();                      // აქ ისრულება`,
  },
  {
    q: Q(
      "როდის სრულდება SQL ქუერი Where/OrderBy-ის დაწერისას?",
      [
        "Where-ის გამოძახებისას",
        "ToListAsync()-ის გამოძახებისას",
        "SaveChanges()-ის გამოძახებისას",
      ],
      1,
      "გადავადებული შესრულება: ქუერი სრულდება შედეგის მიღებისას.",
    ),
  },
  {
    h: "Create: ახალი ობიექტების დამატება",
    b: [
      "Add / AddRange ამატებს მხოლოდ context-ში",
      "SaveChangesAsync აკეთებს INSERT-ს და ავსებს Id-ს",
      "ვალიდაცია ჯერ შეამოწმე, შეცდომები დაიჭირე try/catch-ით (DbUpdateException)",
    ],
    c: `public async Task<int> AddMovie(string title, int duration)
{
  if (string.IsNullOrWhiteSpace(title) || duration <= 0)
    throw new ArgumentException("Invalid data");
  await using var db = new CinemaDbContext();
  var m = new Movie { Title = title, Duration = duration };
  db.Movies.Add(m);
  await db.SaveChangesAsync();
  return m.Id;   // ახლა უკვე შევსებულია
}`,
  },
  {
    h: "Update: განახლება",
    b: [
      "<b>Tracked:</b> ჩაიტვირთე → შეაცვალე → SaveChanges (UPDATE მხოლოდ შეცვლილ სვეტებზე)",
      "<b>Disconnected:</b> Attach + IsModified კონკრეტულ ველზე",
      "<b>Bulk:</b> ExecuteUpdateAsync (EF Core 7+) — არ იტვირთება ობიექტები მეხსიერებაში",
    ],
    c: `var m = await db.Movies.FindAsync(id);
if (m == null) return "ფილმი ვერ მოიძებნა";
m.Title = "New title";
await db.SaveChangesAsync();

// Attach
var t = new Table { Id = 3, Status = TableStatus.Occupied };
db.Attach(t);
db.Entry(t).Property(x => x.Status).IsModified = true;

// Bulk
await db.Showings.Where(s => s.MovieId == 1)
  .ExecuteUpdateAsync(s => s.SetProperty(x => x.TicketPrice, x => x.TicketPrice * 0.9m));`,
  },
  {
    h: "Delete: წაშლა",
    b: [
      "Remove(entity) + SaveChanges",
      "დაკავშირებული ჩანაწერები: Cascade (იშლება ყველა) ან Restrict (შეცდომა)",
      "Soft Delete: IsDeleted/IsAvailable ველი + HasQueryFilter",
      "ExecuteDeleteAsync — bulk წაშლა",
    ],
    c: `mb.Entity<Showing>()
  .HasOne(s => s.Movie).WithMany(m => m.Showings)
  .OnDelete(DeleteBehavior.Restrict);

mb.Entity<Movie>().HasQueryFilter(m => !m.IsDeleted);

db.Movies.Remove(movie);
await db.SaveChangesAsync();`,
  },
  {
    h: "სტატუსები და ტრანზაქციები",
    b: [
      "Change Tracker: Added, Modified, Deleted, Unchanged, Detached",
      "SaveChanges საკუთარი ტრანზაქციაა (ან ყველა, ან არაფერი)",
      "რამდენიმე SaveChanges-ის ერთ ტრანზაქციაში გასაერთიანებლად გამოიყენე BeginTransactionAsync",
    ],
    c: `await using var tx = await db.Database.BeginTransactionAsync();
try {
  db.OrderItems.RemoveRange(old);
  await db.SaveChangesAsync();
  db.OrderItems.AddRange(fresh);
  await db.SaveChangesAsync();
  await tx.CommitAsync();
} catch { await tx.RollbackAsync(); throw; }`,
  },
  {
    q: Q(
      "ერთი ველის (Status) განახლება ჩატვირთვის გარეშე. რა გამოიყენო?",
      ["Add", "Attach და Property(...).IsModified = true", "Remove"],
      1,
      "მხოლოდ ამ ველზე გენერირდება UPDATE.",
    ),
  },
  {
    q: Q(
      "რა მოხდება, თუ ფილმს აქვს სეანსები და FK არის Restrict?",
      [
        "სეანსებიც იშლება",
        "DbUpdateException — წაშლა აკრძალულია",
        "ფილმი ირჩება შეცდომის გარეშე",
      ],
      1,
      "ეს ვალიდაციაც შეგიძლია წინასწარ გადაამოწმო (Any).",
    ),
  },
  TK("კლასში 1", "CinemaBookingSystem: Movies და სეანსები", [
    "გამოიყენე შენი CinemaDb (ef2) ან დააგენერირე მოდელი scaffold-ით",
    "<b>1.1 AddMovie</b>(title, director, duration, year, genre): Title/Director არ იყოს ცარიელი, Duration &gt; 0, ReleaseYear რეალისტური; დააბრუნე Id",
    "<b>1.2 UpdateMovie</b>: Id-ით ძებნა, ველების შეცვლა; თუ ვერ მოიძებნა — შეტყობინება",
    "<b>1.3 DeleteMovie</b>: ორი ვარიანტი — Soft (არ იშლება აქტიური სეანსებით) და Cascade (იშლება სეანსებიც და ბილეთებიც)",
    "<b>2.1 CreateShowing</b>: ShowDate მომავალში, ShowTime 10:00–23:00, იგივე დარბაზში იგივე დროს სხვა სეანსი არ იყოს",
    "<b>2.2 ძებნა</b>: ფილმით, თარიღით, ჟანრით; ფასით დალაგება; Include Movie და Hall",
    "<b>2.3 ფასის განახლება</b>: ერთი სეანსი; ფილმის ყველა სეანსი (bulk); discount % დილის (&lt; 12:00) სეანსებზე, IMAX-ის გარეშე",
  ]),
  TK("კლასში 2", "CinemaBookingSystem: ბილეთები", [
    "<b>3.1 PurchaseTicket</b>(showingId, seat, name, phone): ადგილი 1-დან TotalSeats-მდე, არ არის დაკავებული, PurchaseDate ავტომატურად",
    "<b>3.2 CancelTicket</b>: დაშვებულია მხოლოდ სეანსამდე მინ. 2 საათის დარჩენისას; ჩანაწერი იშლება",
    "<b>3.3 სეანსის სტატისტიკა</b>: დაკავებული ადგილები, თავისუფალი ადგილების რაოდენობა, შემოსავალი",
    "დაამატე Console.WriteLine თითოეული ოპერაციის შესამოწმებლად",
    "ბონუსი: Inner Join (ფილმები და სეანსები, თარიღით დალაგებული) — სრულად ef5-ში განვიხილავთ",
  ]),
  TK("საშინაო 1", "რესტორნის სისტემა: Create და Read (RestaurantService)", [
    "<b>AddMenuItem</b>(name, description, price, category): price &gt; 0, დააბრუნე Id",
    "<b>AddWaiter</b>(firstName, lastName, phone, email): Email უნიკალური, HireDate = დღეს",
    "<b>CreateReservationWithMenu</b>(customer, phone, date, guests, tableId, waiterId, List&lt;(menuItemId, quantity)&gt;): შექმენი Reservation + OrderItem-ები, დააბრუნე სრული ინფორმაცია",
    "<b>GetAvailableTables</b>: Status == Available, დალაგებული TableNumber-ით, მხოლოდ Id, TableNumber, Capacity",
    "<b>GetMenuByCategory</b>(category): IsAvailable == true, ფასით ზრდადობით",
    "<b>GetWaiterWithReservations</b>(waiterId): Include; მიმტანის სახელი და რეზერვაციების რაოდენობა",
    "<b>GetTodayReservations</b>: დღევანდელი რეზერვაციები Table, Waiter და OrderItem+MenuItem-ით (დრო, მაგიდა, მიმტანი, კერძების რაოდ.)",
    "<b>GetTopSellingMenuItems</b>: Top 5 შეკვეთილი კერძი (Name, Category, OrderCount)",
  ]),
  TK("საშინაო 2", "რესტორნის სისტემა: Update, Delete და ტექნიკური მოთხოვნები", [
    "<b>UpdateMenuItemPrice</b>(id, newPrice): კერძი უნდა არსებობდეს, ფასი &gt; 0; დააბრუნე განახლებული MenuItem",
    "<b>ChangeTableStatus</b>(tableId, newStatus): Attach() და მხოლოდ Status",
    "<b>UpdateReservationStatus</b>: Occupied → Available შეცვლისას Table-ის სტატუსიც Available",
    "<b>ModifyReservationOrder</b>: ობიექტების წაშლა და ახლების დამატება Transaction-ით",
    "<b>RemoveMenuItem</b>: აქტიურ რეზერვაციაში არ უნდა იყოს (შეგიძლიათ IsAvailable = false)",
    "<b>CancelReservation</b>: Status → Cancelled, მაგიდა → Available",
    "<b>DeleteWaiter</b>: აქტიური (Confirmed/Occupied) რეზერვაციები არ უნდა იყოს; ძველი რეზერვაციები დაასრულე (Completed) წაშლამდე",
    "<b>ტექნიკური:</b> try/catch, async/await, using (Dispose), Method და Query syntax ერთად, Console.WriteLine-ები ტესტირებისთვის",
    "ბონუსი: DashboardService (GetRestaurantStatistics, GetMonthlyReport). Join/GroupBy დავალებები გადავიტანთ ef5-ში",
  ]),
];
L.ef4 = [
  {
    h: "Entity Framework მიგრაციები",
    b: [
      "რა არის მიგრაცია და რატომ არის საჭირო",
      "გენერირება და გამოყენება: CLI და PMC",
      "სქემის ცვლილებები და მონაცემთა მიგრაცია",
      "საწყისი მონაცემები (Seed)",
    ],
  },
  {
    h: "რა არის მიგრაცია?",
    b: [
      "ბაზის სქემის ზრდადი, ვერსიონირებული ცვლილებები — მონაცემების დაკარგვა არ ხდება",
      "EF ადარებს მოდელს და <b>ModelSnapshot</b>-ს და გენერირებს მიგრაციის კოდს",
      "თითო მიგრაცია: Up() — გამოყენება, Down() — დაბრუნება",
      "გამოყენებული მიგრაციები ინახება ცხრილში __EFMigrationsHistory",
      "რატომ: უსაფრთხო ევოლუცია, ავტომატიზაცია, ერთიანი გარემოები, ბრიგადული სამუშაო (Git)",
    ],
  },
  {
    h: "მიგრაციის გენერირება და გამოყენება",
    b: [
      "CLI — cross-platform, CI/CD-ისთვის",
      "PMC — Visual Studio-ში (Tools → NuGet → Package Manager Console)",
      "სახელი უნდა ასახავდეს მიზანს: AddMovieCreatedAt, არა Migration1",
    ],
    c: `// CLI                                   // PMC
dotnet ef migrations add InitialCreate    Add-Migration InitialCreate
dotnet ef database update                 Update-Database
dotnet ef database update InitialCreate   Update-Database InitialCreate   // rollback
dotnet ef migrations remove               Remove-Migration               // ბოლო გაუტარებელი
dotnet ef migrations script               Script-Migration               // SQL ფაილი`,
  },
  {
    h: "სქემის ცვლილებები",
    b: [
      "შეაცვალე კლასი/კონფიგურაცია → დაამატე ახალი მიგრაცია → update",
      "ყოველთვის გადახედე გენერირებული კოდი: DropColumn ან AlterColumn შეიძლება მონაცემების დაკარგვა გამოიწვიოს",
      "სავალდებულო სვეტის დამატებისას მიუთითე default მნიშვნელობა",
    ],
    c: `public class Movie { ... public DateTime CreatedAt { get; set; } }

// გენერირებული მიგრაცია
protected override void Up(MigrationBuilder mb)
  => mb.AddColumn<DateTime>("CreatedAt", "Movies", nullable: false,
       defaultValueSql: "GETDATE()");
protected override void Down(MigrationBuilder mb)
  => mb.DropColumn("CreatedAt", "Movies");`,
  },
  {
    h: "მონაცემთა მიგრაცია და Seed",
    b: [
      "მიგრაციაში შეიძლება SQL-ის გაშვება: migrationBuilder.Sql()",
      "საწყისი მონაცემები დეკლარაციულად: HasData() — EF თვითონ ქმნის მიგრაციას",
      "Seed-ის შეცვლაც ახალ მიგრაციას ითხოვს",
      "დიდ ცხრილებზე მონაცემთა მიგრაცია შეიძლება ნელი იყოს — ჯერ staging-ზე გამოსცადე",
    ],
    c: `protected override void Up(MigrationBuilder mb)
{
  mb.AddColumn<string>("Country", "Movies", nullable: true);
  mb.Sql("UPDATE Movies SET Country = 'USA' WHERE Country IS NULL");
}

// OnModelCreating
mb.Entity<Hall>().HasData(new Hall { Id = 1, HallNumber = 1, TotalSeats = 80 });`,
  },
  {
    h: "Best Practices",
    b: [
      "აღწერითი სახელები",
      "მიგრაციები შეინახე Git-ში",
      "მუდმივად გაუშვი development-ში; უკვე გაზიარებულ მიგრაციის ფაილებს ხელს ნუ შეახებ",
      "დესტრუქციული ცვლილებების წინ backup",
      "Production-ში გამოიყენე SQL script ან CI/CD, არა ხელით Update-Database",
    ],
  },
  {
    q: Q(
      "სად ინახება გამოყენებული მიგრაციების ისტორია ბაზაში?",
      ["ცხრილში __EFMigrationsHistory", "ცხრილში Migrations", "Program.cs-ში"],
      0,
      "EF ამ ცხრილიდან იცის, რომელი მიგრაციებია უკვე გამოყენებული.",
    ),
  },
  {
    q: Q(
      "როგორ დავბრუნდეთ ბაზა წინა მიგრაციაზე?",
      [
        "dotnet ef migrations add",
        "dotnet ef database update <წინა სახელი>",
        "dotnet ef migrations script",
      ],
      1,
      "ბაზა დაბრუნდება Down() მეთოდებით.",
    ),
  },
  TK("კლასში", "მიგრაციები CinemaBookingSystem-ზე", [
    "თუ მიგრაცია ჯერ არ გაქვს, შექმენი <code>InitialCreate</code> და გაუშვი <code>database update</code>",
    "დაამატე <code>Movie.CreatedAt</code> → მიგრაცია <code>AddMovieCreatedAt</code> → update; გადახედე Up/Down",
    "დაამატე სვეტი <code>Country</code> და მიგრაციაში <code>migrationBuilder.Sql</code>-ით შეავსე არსებული ჩანაწერები",
    "დაამატე ახალი seed (HasData) და მიგრაცია სახელით <code>SeedMoreMovies</code>",
    "დააბრუნე ბაზა <code>InitialCreate</code>-მდე, შემდეგ კვლავ გაუშვი <code>database update</code>",
    "დააგენერირე SQL სკრიპტი: <code>dotnet ef migrations script</code>",
  ]),
  TK("საშინაო", "მიგრაციები რესტორნის სისტემაში", [
    "დაამატე <code>MenuItem.CreatedDate</code> და <code>Reservation.Notes</code> (სუფთა მიგრაციებით, აღწერითი სახელებით)",
    "მიგრაციაში SQL-ით შეავსე არსებული ჩანაწერების CreatedDate",
    "Seed: მინ. 8 კერძი, 4 მაგიდა, 3 მიმტანი HasData-ით (თუ უკვე გაქვთ — დაამატე მეტი)",
    "მიგრაციები GitHub-ზე; README-ში აღწერე ყოველი მიგრაციის მიზანი",
    "ბონუსი: Down() მეთოდის სწორად იმპლემენტაცია და rollback-ის ტესტი",
  ]),
];
L.ef5 = [
  {
    h: "რთული ქუერები EF Core-ში",
    b: [
      "შეერთება (Join), დაჯგუფება (GroupBy), აგრეგაცია, Subquery",
      "დაკავშირებული ენთითები: Eager, Lazy, Explicit loading",
      "Raw SQL",
    ],
  },
  {
    h: "Join: შეერთება",
    b: [
      "უფრო მარტივია navigation property-ებით (<code>Include</code> ან პირდაპირ s.Movie.Title)",
      "Explicit join — როცა კავშირი FK-ით არ არის განსაზღვრული",
    ],
    c: `// Inner Join
var q = from s in db.Showings
        join m in db.Movies on s.MovieId equals m.Id
        orderby s.ShowDate
        select new { m.Title, m.Director, s.ShowDate, s.TicketPrice };

// Method syntax
var q2 = db.Showings.Join(db.Movies, s => s.MovieId, m => m.Id,
  (s, m) => new { m.Title, s.ShowDate });

// navigation-ით
var q3 = db.Showings.Select(s => new { s.Movie.Title, s.Hall.HallNumber });`,
  },
  {
    h: "Left Join",
    b: [
      "GroupJoin + DefaultIfEmpty (SelectMany)",
      "მაგიდები რეზერვაციების რაოდენობით, 0-ის ჩათვლით",
    ],
    c: `var tables = from t in db.Tables
  join r in db.Reservations on t.Id equals r.TableId into g
  select new { t.TableNumber, t.Location, ReservationCount = g.Count() };

// სტრიქონებით (თუ გინდა თითო რეზერვაცია + null):
// from r in g.DefaultIfEmpty() select new { t.TableNumber, r }`,
  },
  {
    h: "GroupBy და აგრეგაცია",
    b: [
      "GroupBy → Select ობიექტი Key-ით და აგრეგატებით",
      "Count, Sum, Average, Min, Max",
      "კონდიციური აგრეგაცია: GroupBy-ის შემდეგ Where = SQL HAVING",
    ],
    c: `var stats = await db.MenuItems
  .GroupBy(m => m.Category)
  .Select(g => new {
    Category = g.Key, Count = g.Count(),
    Avg = g.Average(x => x.Price), Min = g.Min(x => x.Price), Max = g.Max(x => x.Price) })
  .Where(x => x.Count > 1)    // HAVING
  .ToListAsync();

var byMonth = db.Reservations
  .GroupBy(r => new { r.ReservationDate.Year, r.ReservationDate.Month });`,
  },
  {
    h: "Subquery",
    b: [
      "LINQ-ში იგივე იდეაა: შიგა ქუერის შედეგს გარე ქუერი იყენებს",
      "Any / All / Contains — EXISTS / IN ექვივალენტები",
      "!Any — NOT EXISTS (რასაც არ შეუკვეთიავთ)",
    ],
    c: `// საშუალოზე მეტი რეზერვაციებით
var avg = await db.Waiters.AverageAsync(w => w.Reservations.Count);
var top = await db.Waiters.Where(w => w.Reservations.Count > avg).ToListAsync();

// არასდროს შეკვეთილი კერძები
var never = await db.MenuItems
  .Where(m => !db.OrderItems.Any(o => o.MenuItemId == m.Id)).ToListAsync();`,
  },
  {
    h: "Eager, Lazy და Explicit Loading",
    b: [
      "<b>Eager:</b> Include / ThenInclude — ყველაფერი ერთ ქუერიში",
      "<b>Lazy:</b> დაკავშირებული მონაცემები იტვირთება მხოლოდ წვდომისას; საჭიროა Proxies პაკეტი და virtual navigation property-ები",
      "<b>Explicit:</b> Entry(...).Load() — ხელით",
      "Lazy-ს რისკი: N+1 პრობლემა — თითო ჩანაწერზე ახალი ქუერი",
    ],
    c: `var res = await db.Reservations
  .Include(r => r.Table).Include(r => r.Waiter)
  .Include(r => r.OrderItems).ThenInclude(o => o.MenuItem)
  .ToListAsync();

// Lazy: dotnet add package Microsoft.EntityFrameworkCore.Proxies
options.UseLazyLoadingProxies();
// public virtual Table Table { get; set; }

// Explicit
await db.Entry(res[0]).Collection(r => r.OrderItems).LoadAsync();`,
  },
  {
    h: "Raw SQL",
    b: [
      "FromSqlInterpolated — პარამეტრები უსაფრთხოა ავტომატურად",
      "FromSqlRaw — მომხმარებლის შეყვანას არასდროს მიუმატო სტრინგად (SQL Injection!)",
      "FromSql-ის შემდეგ შეგიძლია LINQ-ის დამატება (Where, OrderBy)",
      "ExecuteSqlInterpolatedAsync — UPDATE/DELETE ბრძანებებისთვის",
    ],
    c: `var min = 20m;
var items = await db.MenuItems
  .FromSqlInterpolated($"SELECT * FROM MenuItems WHERE Price > {min}")
  .OrderBy(m => m.Name).ToListAsync();

await db.Database.ExecuteSqlInterpolatedAsync(
  $"UPDATE Tables SET Status = 'Available' WHERE Id = {tableId}");`,
  },
  {
    q: Q(
      "რა არის N+1 პრობლემა?",
      [
        "ერთი ქუერი ძალიან ნელა სრულდება",
        "თითო ჩანაწერზე ამატებითი ქუერი (მაგ. Lazy loading ციკლში)",
        "განმეორებადი მიგრაცია",
      ],
      1,
      "Include ამას თავიდან გვაცილებს.",
    ),
  },
  {
    q: Q(
      "რომელი უსაფრთხოა SQL Injection-ისგან?",
      [
        'FromSqlRaw("... WHERE Name = " + name)',
        'FromSqlInterpolated($"... WHERE Name = {name}")',
        "ორივე იგივეა",
      ],
      1,
      "Interpolated ვერსია სტრინგს პარამეტრად აქცევს.",
    ),
  },
  TK("კლასში", "Join და GroupBy", [
    "<b>Cinema 4.1:</b> Inner Join — ფილმები და სეანსები (ფილმის სახელი, რეჟისორი, თარიღი, დრო, ფასი), დალაგებული თარიღით",
    "<b>GetReservationsWithTableInfo:</b> Inner Join Reservation ↔ Table (CustomerName, ReservationDate, TableNumber, Location)",
    "<b>GetAllTablesWithReservationCount:</b> Left Join, 0 თუ რეზერვაცია არ აქვს",
    "<b>GetMenuItemsByCategory:</b> GroupBy Category → ItemCount, AveragePrice, MinPrice, MaxPrice",
    "<b>GetReservationsByMonth:</b> GroupBy Year+Month → ReservationCount, TotalGuests",
    "ყველა ქუერის შედეგი გამოიტანე Console-ში, SQL კი ჩართე <code>LogTo</code>-ით",
  ]),
  TK(
    "საშინაო (შემოთავაზებული, შემოკლებული)",
    "რესტორნის სისტემა: რთული ქუერები",
    [
      "<b>GetCompleteOrderDetails</b>(reservationId): Reservation → OrderItem → MenuItem, Table, Waiter; კერძები რაოდენობით და ფასით, საერთო თანხა",
      "<b>GetWaiterPerformance:</b> GroupBy Waiter → სულ, დასრულებული და გაუქმებული რეზერვაციების რაოდენობა, საშუალო სტუმრები",
      "<b>GetTableUtilization:</b> საშუალო სტუმარი / Capacity * 100, კლებადობით",
      "<b>GetTopWaitersAboveAverage:</b> Subquery — საშუალოზე მეტი რეზერვაციები, DifferenceFromAverage",
      "<b>GetMenuItemsNeverOrdered:</b> !Any",
      "<b>GetCategoryRevenue:</b> Sum(Quantity * Price) კატეგორიით, მხოლოდ TotalRevenue &gt; 500",
      "სურვილისამებრ ერთი ქუერი FromSqlInterpolated-ით და ერთი Include/ThenInclude-ით",
      "ბონუსი: თვიური ანგარიში, Top 3 კერძი თითო კატეგორიაში, სეზონური ტენდენციები, პიკური საათები",
    ],
  ),
];
L.sql1 = [
  {
    h: "მონაცემთა ბაზების თეორიის შესავალი",
    b: [
      "ისტორია და მოდელების შედარება",
      "ბაზა, DBMS და რელაციური მოდელი",
      "MS SQL Server: შედარება, ინსტალაცია, ხელსაწყოები",
      "ბაზის შექმნა და პარამეტრები",
    ],
  },
  {
    h: "ისტორია და განვითარების ეტაპები",
    b: [
      "<b>1960-ები:</b> ფაილური სისტემები, დიდი რედუნდანტობა",
      "<b>1970-ები:</b> ე. კოდის რელაციური მოდელი (1970); იერარქიული და ქსელური მოდელები",
      "<b>1980-ები:</b> SQL-ის სტანდარტიზაცია, Oracle, DB2, ACID",
      "<b>1990-ები:</b> ობიექტზე ორიენტირებული ბაზები, client-server, ვებ აპლიკაციები",
      "<b>2000-დან დღემდე:</b> NoSQL, ღრუბლოვანი ბაზები, in-memory, NewSQL",
    ],
  },
  {
    h: "ბაზა და DBMS",
    b: [
      "<b>მონაცემთა ბაზა</b> — დაკავშირებული მონაცემების სტრუქტურირებული კოლექცია",
      "<b>DBMS</b> — პროგრამა აპლიკაციასა და ბაზას შორის",
      "მართავს: შენახვას და მოძიებას, უსაფრთხოებას, მთლიანობას, backup/restore, თანადროულ წვდომას",
      "უპირატესობები: მონაცემთა დამოუკიდებლობა, ნაკლები რედუნდანტობა, კონსისტენტურობა, უკეთესი გაზიარება",
    ],
  },
  {
    h: "მოდელების შედარება (1)",
    b: [
      "<b>ფაილური:</b> მარტივი, მაგრამ რედუნდანტული და ინკონსისტენტური",
      "<b>იერარქიული:</b> ხისებრი სტრუქტურა, სწრაფი წვდომა, მაგრამ ხისტი",
      "<b>ქსელური:</b> გრაფი, many-to-many, რთული ნავიგაცია",
    ],
  },
  {
    h: "მოდელების შედარება (2)",
    b: [
      "<b>რელაციური:</b> ცხრილები, SQL, მონაცემთა დამოუკიდებლობა; ნაკლი — დაკავშირებულ მონაცემებზე JOIN-ები სჭირდება",
      "<b>ობიექტზე ორიენტირებული:</b> რთული ტიპები, მემკვიდრობა; სტანდარტიზაცია შეზღუდულია",
      "კურსი: სამუშაოდ რელაციური მოდელი + SQL; ობიექტებთან კავშირს EF Core ამარტივებს",
    ],
  },
  {
    q: Q(
      "ვინ წარმოადგინა რელაციური მოდელი?",
      ["ედგარ კოდი, 1970", "ბილ გეიტსი, 1985", "დენის რიჩი, 1995"],
      0,
      "კოდის მოდელი ეფუძნება სიმრავლეთა თეორიას.",
    ),
  },
  {
    h: "რელაციური მოდელის კონცეფციები",
    b: [
      "<b>რელაცია (ცხრილი):</b> თუპლების კოლექცია",
      "<b>თუპლი (რიგი):</b> ერთი ჩანაწერი",
      "<b>ატრიბუტი (სვეტი):</b> სახელიანი მონაცემი დომენით",
      "<b>დომენი:</b> ატრიბუტის დასაშვები მნიშვნელობების სიმრავლე",
      "<b>Primary Key</b> ცალსახად იდენტიფიცირებს რიგს; <b>Foreign Key</b> აკავშირებს ცხრილებს",
    ],
  },
  {
    h: "მთლიანობის წესები",
    b: [
      "<b>Entity integrity:</b> PK არ შეიძლება იყოს NULL",
      "<b>Referential integrity:</b> FK უნდა მიუთითებდეს არსებულ PK-ზე",
      "NULL მნიშვნელობების სისტემური მოპყრობა",
    ],
    c: `CREATE TABLE Customers (
  CustomerId INT PRIMARY KEY,
  Name NVARCHAR(100) NOT NULL
);
CREATE TABLE Orders (
  OrderId INT PRIMARY KEY,
  CustomerId INT NOT NULL
    FOREIGN KEY REFERENCES Customers(CustomerId)
);`,
  },
  {
    q: Q(
      "რომელი წესი უზრუნველყოფს, რომ FK მიუთითებდეს არსებულ ჩანაწერზე?",
      ["Entity integrity", "Referential integrity", "Domain integrity"],
      1,
      "Referential integrity გამორიცხავს არავალიდურ კავშირებს.",
    ),
  },
  {
    h: "SQL Server და სხვა DBMS-ები",
    b: [
      "<b>SQL Server</b> — Microsoft-ის, კომერციული (Developer/Express უფასოა), T-SQL, SSMS, Azure",
      "<b>Oracle</b> — ძვირი, enterprise დონე",
      "<b>MySQL, PostgreSQL</b> — ღია წყარო, მულტიპლატფორმული",
      "უპირატესობები: Microsoft-თან ინტეგრაცია (.NET, EF Core), შესანიშნავი ხელსაწყოები, უსაფრთხოება",
      "განსახილველი მხარეები: ლიცენზირების ხარჯები დიდ სისტემებზე, Windows-ზე ორიენტირება (Linux-ზეც არის)",
    ],
  },
  {
    h: "SQL Server-ის ინსტალაცია",
    b: [
      "ჩამოტვირთე <b>Developer</b> (უფასო) ან Express ედიცია Microsoft-ის საიტიდან",
      "გაუშვი setup.exe ადმინისტრატორის უფლებებით → New installation",
      "ფუნქციები: Database Engine Services (აუცილებელია)",
      "აუთენტიფიკაცია: Windows ან Mixed (sa-პაროლი); დაამატე შენი მომხმარებელი ადმინად",
      "შემდეგ ჩამოტვირთე და დააყენე SQL Server Management Studio (SSMS)",
      "Mac/Linux: SQL Server Docker-ით + Azure Data Studio",
    ],
  },
  {
    h: "ხელსაწყოები",
    b: [
      "<b>SSMS:</b> Object Explorer, Query Editor (IntelliSense), Activity Monitor, backup/restore wizard",
      "<b>Configuration Manager:</b> სერვისები, ქსელის პროტოკოლები",
      "<b>sqlcmd</b> — ბრძანებათა ხაზიდან ქუერები; <b>bcp</b> — მასობრივი import/export",
      "Profiler, Tuning Advisor, Import/Export Wizard",
    ],
  },
  {
    h: "ბაზის შექმნა",
    b: [
      "SSMS: Databases → მარჯვენა ღილაკი → New Database",
      "ან T-SQL: CREATE DATABASE",
      "ფაილები: <b>.mdf</b> — primary data, <b>.ndf</b> — secondary data, <b>.ldf</b> — transaction log",
      "Filegroup-ები: ფაილების ლოგიკური ჯგუფები (შესრულება, backup, კონტროლი)",
    ],
    c: `CREATE DATABASE StudentDB
ON (NAME = 'StudentDB', FILENAME = 'C:\\Data\\StudentDB.mdf',
    SIZE = 100MB, MAXSIZE = 500MB, FILEGROWTH = 10MB)
LOG ON (NAME = 'StudentDB_Log', FILENAME = 'C:\\Data\\StudentDB_Log.ldf',
    SIZE = 10MB, FILEGROWTH = 10%);`,
  },
  {
    h: "ბაზის პარამეტრები და მართვა",
    b: [
      "<b>Collation</b> — სიმბოლოების დალაგების წესები",
      "<b>Recovery model:</b> FULL, SIMPLE, BULK_LOGGED",
      "<b>AUTO_SHRINK</b> — OFF (არ არის რეკომენდებული ON)",
      "ზომის შეცვლა: ALTER DATABASE ... MODIFY FILE",
      "გადარქმევა: SINGLE_USER → MODIFY NAME → MULTI_USER",
      "წაშლა: DROP DATABASE — ჯერ backup, აქტიური კავშირები არ უნდა იყოს, სისტემური ბაზები არ იშლება",
    ],
    c: `ALTER DATABASE StudentDB SET RECOVERY SIMPLE;
ALTER DATABASE StudentDB SET AUTO_SHRINK OFF;
ALTER DATABASE StudentDB MODIFY FILE (NAME = 'StudentDB', SIZE = 200MB);`,
  },
  {
    q: Q(
      "რას ინახავს .ldf ფაილი?",
      ["ორიგინალ მონაცემებს", "ტრანზაქციების ლოგს", "კონფიგურაციას"],
      1,
      ".mdf/.ndf — მონაცემები, .ldf — transaction log.",
    ),
  },
  TK("კლასში", "SQL Server-ის დაყენება და StudentDB", [
    "დააინსტალირე <b>SQL Server Developer Edition</b> (Windows-ზე)",
    "დააინსტალირე <b>SQL Server Management Studio (SSMS)</b> და დაამყარე კავშირი",
    "შექმენი ბაზა <b>StudentDB</b> ორივე გზით: SSMS-ით და T-SQL-ით (სხვადასხვა სახელებით)",
    "მოძებნე .mdf და .ldf ფაილები დისკზე",
    "შეაცვალე Recovery model და შეამოწმე AUTO_SHRINK = OFF",
    "გადაარქვი ბაზა (SINGLE_USER → MODIFY NAME → MULTI_USER), შემდეგ წაშალე ერთი სატესტო ბაზა",
    "გადაიღე სქრინშოთები წარმატებული ინსტალაციისას",
    "დააფიქსირე ყველა პრობლემა და მისი გადაჭრის გზები",
  ]),
  TK("საშინაო", "ონლაინ წიგნის მაღაზიის ბაზის დიზაინი", [
    "მოთხოვნები: წიგნები, ავტორები, მომხმარებლები და შეკვეთების აღრიცხვა",
    "ერთი წიგნის მრავალი ავტორი (many-to-many)",
    "მარაგის დონეების კონტროლი",
    "მომხმარებლების მისამართებისა და გადახდის მეთოდების შენახვა",
    "<b>ჩასაბარებელი 1:</b> Entity-Relationship დიაგრამა",
    "<b>2:</b> ცხრილების სტრუქტურები მონაცემთა ტიპებით",
    "<b>3:</b> Primary და Foreign Key ურთიერთობები",
    "<b>4:</b> CREATE TABLE ინსტრუქციების მაგალითები (მინ. ორი ცხრილისთვის)",
    "<b>5:</b> შესაძლო filegroup ორგანიზაცია (მაგ. შეკვეთების და კატალოგის ცხრილები ცალ-ცალკე) და რატომ",
  ]),
];
L.sql2 = [
  {
    h: "MS SQL ცხრილებთან მუშაობის საფუძვლები",
    b: [
      "ცხრილი, კონვენციები, constraint-ები, მონაცემთა ტიპები",
      "ინდექსები",
      "SQL, T-SQL, DDL/DML/DCL",
      "CREATE, ALTER, DROP TABLE",
    ],
  },
  {
    h: "რა არის ცხრილი?",
    b: [
      "მონაცემების სამშენებლო ბლოკი: სტრიქონები (ჩანაწერები) + სვეტები (ველები)",
      "თითო სვეტს აქვს სახელი, მონაცემთა ტიპი და შეზღუდვები",
      "SQL Server: მაქს. 1024 სვეტი ცხრილში, სტრიქონების რაოდენობა შეზღუდულია მხოლოდ დისკის ზომით",
      "მაგალითი: Employees(EmployeeID, Name, HireDate)",
    ],
  },
  {
    h: "Primary Key, Default და Unique",
    b: [
      "<b>PRIMARY KEY:</b> უნიკალური, NULL-ის გარეშე, ცხრილში მხოლოდ ერთი, ავტომატურად ქმნის clustered index-ს",
      "<b>UNIQUE:</b> შეიძლება რამდენიმე ცხრილში, შეიძლება ერთი NULL, clustered index-ს არ ქმნის",
      "<b>DEFAULT:</b> ავტომატური მნიშვნელობა (მაგ. GETDATE())",
      "<b>IDENTITY(1,1):</b> ავტომატური რიცხვი (დაწყება, ზრდა)",
    ],
    c: `CREATE TABLE Employees (
  EmployeeID INT IDENTITY(1,1) PRIMARY KEY,
  Email NVARCHAR(100) UNIQUE,
  HireDate DATE DEFAULT GETDATE(),
  IsActive BIT DEFAULT 1
);`,
  },
  {
    h: "მონაცემთა ტიპები",
    b: [
      "<b>მთელი:</b> TINYINT, SMALLINT, <b>INT</b>, BIGINT",
      "<b>ტექსტი:</b> CHAR/VARCHAR — ASCII; <b>NCHAR/NVARCHAR</b> — Unicode (ქართულისთვის საჭიროა!), ტექსტში N'სტრინგი'; TEXT მოძველებულია",
      "<b>რეალური:</b> FLOAT, REAL — მიახლოებითი სიზუსტე",
      "<b>ზუსტი:</b> DECIMAL(p,s), NUMERIC — ფინანსებისთვის (p — სულ ციფრები, s — წერტილის შემდეგ)",
      "<b>თარიღი/დრო:</b> DATE, TIME, DATETIME2 (DATETIME ნაკლებად რეკომენდებულია)",
      "სხვა: BIT (0/1/NULL), UNIQUEIDENTIFIER (GUID), XML, VARBINARY",
    ],
  },
  {
    q: Q(
      "რომელი ტიპი შეინახავს ქართულ სახელებს სწორად?",
      ["VARCHAR(50)", "NVARCHAR(50)", "CHAR(50)"],
      1,
      "Unicode სიმბოლოებისთვის NVARCHAR საჭიროა.",
    ),
  },
  {
    q: Q(
      "რომელი ტიპია სწორი ფასისთვის?",
      ["FLOAT", "DECIMAL(10,2)", "REAL"],
      1,
      "DECIMAL ინახავს ზუსტ მნიშვნელობას, FLOAT — მიხლოვებითს.",
    ),
  },
  {
    h: "ინდექსები",
    b: [
      "ინდექსი აჩქარებს ძებნას (წიგნის საძიებლის მსგავსად) — SELECT, WHERE, JOIN, ORDER BY",
      "<b>Clustered:</b> ფიზიკურად ალაგებს სტრიქონებს, ცხრილში მხოლოდ ერთი (ჩვეულებრივ PK-ზე)",
      "<b>Non-clustered:</b> ცალკე სტრუქტურა მინიშნებებით, შეიძლება რამდენიმე",
      "შიდა სტრუქტურა: B-Tree (Root → Index pages → Leaf)",
      "ფასი: INSERT/UPDATE უფრო ნელა — არ დააინდექსო ყველაფერი",
    ],
    c: `CREATE NONCLUSTERED INDEX IX_Employees_LastName
  ON Employees (LastName);
CREATE UNIQUE INDEX UX_Employees_Email ON Employees (Email);`,
  },
  {
    q: Q(
      "რამდენი clustered index შეიძლება იყოს ერთ ცხრილს?",
      ["მხოლოდ ერთი", "ერთი თითო სვეტზე", "რამდენიც გვინდა"],
      0,
      "მონაცემები ფიზიკურად მხოლოდ ერთი წესით შეიძლება დალაგდეს.",
    ),
  },
  {
    h: "SQL, T-SQL, DDL / DML / DCL",
    b: [
      "SQL — ANSI სტანდარტი (SQL-92, SQL:1999 ... SQL:2016 — JSON), დიალექტები: T-SQL, PL/SQL, MySQL, PostgreSQL",
      "<b>T-SQL:</b> ცვლადები, IF/WHILE, TRY...CATCH, შენახული პროცედურები, CTE",
      "<b>DDL</b> — სტრუქტურა: CREATE, ALTER, DROP, TRUNCATE",
      "<b>DML</b> — მონაცემები: SELECT, INSERT, UPDATE, DELETE",
      "<b>DCL</b> — წვდომა: GRANT, REVOKE",
    ],
  },
  {
    h: "CREATE TABLE",
    b: [
      "სინტაქსი: ცხრილის სახელი, სვეტები (სახელი, ტიპი, constraint-ები), ცხრილის constraint-ები",
      "გასაგები სახელები, სწორი ტიპები, საჭიროებისას NOT NULL",
    ],
    c: `CREATE TABLE Products (
  ProductID INT IDENTITY(1,1) PRIMARY KEY,
  ProductName NVARCHAR(100) NOT NULL,
  CategoryID INT,
  Price DECIMAL(10,2) DEFAULT 0.00,
  InStock BIT DEFAULT 1,
  CreatedDate DATETIME DEFAULT GETDATE(),
  UNIQUE (ProductName)
);`,
  },
  {
    h: "Foreign Key და CHECK",
    b: [
      "სახელებით constraint-ები უფრო მართვადია (PK_, FK_, CK_, UQ_)",
      "FK მიუთითებს არსებულ PK-ზე; CHECK — მნიშვნელობის წესი",
      "ჯერ შექმენი მთავარი (Categories) ცხრილი, შემდეგ დამოკიდებული",
    ],
    c: `CREATE TABLE Categories (
  CategoryID INT IDENTITY PRIMARY KEY,
  Name NVARCHAR(50) NOT NULL
);
CREATE TABLE Items (
  ItemID INT IDENTITY PRIMARY KEY,
  CategoryID INT NOT NULL,
  Price DECIMAL(10,2) NOT NULL,
  CONSTRAINT FK_Items_Categories FOREIGN KEY (CategoryID)
    REFERENCES Categories(CategoryID),
  CONSTRAINT CK_Items_Price CHECK (Price >= 0)
);`,
  },
  {
    h: "ALTER TABLE",
    b: [
      "ADD — ახალი სვეტი; ALTER COLUMN — ტიპის/ზომის შეცვლა; DROP COLUMN — სვეტის წაშლა",
      "ADD CONSTRAINT — შეზღუდვის დამატება",
      "ზომის შემცირება ან სვეტის წაშლა მონაცემების დაკარგვას იწვევს — ჯერ backup",
    ],
    c: `ALTER TABLE Products ADD Description NVARCHAR(500);
ALTER TABLE Products ALTER COLUMN Price DECIMAL(12,2);
ALTER TABLE Products DROP COLUMN Description;
ALTER TABLE Products ADD CONSTRAINT FK_Products_Category
  FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID);`,
  },
  {
    h: "DROP და TRUNCATE",
    b: [
      "DROP TABLE — წაშლის ცხრილს მთლიანად, დაბრუნება არ არის",
      "FK-ით მინიშნებულ ცხრილს ვერ წაშლი: ჯერ დამოკიდებული ცხრილი (ან FK constraint)",
      "TRUNCATE TABLE — მონაცემების წაშლა, სტრუქტურა რჩება",
    ],
    c: `-- სწორი რიგი: თავდაპირველად "ბავშვები", შემდეგ "მშობლები"
DROP TABLE IF EXISTS Items;
DROP TABLE IF EXISTS Categories;

ALTER TABLE Items DROP CONSTRAINT FK_Items_Categories;  -- ან FK-ს ჯერ წაშლა`,
  },
  {
    q: Q(
      "ერთი ცხრილი (Authors) მინიშნებულია სხვა ცხრილიდან FK-ით. რას აკეთებ DROP TABLE Authors?",
      [
        "წაიშლება და კავშირებიც გაუქმდება",
        "შეცდომას დააბრუნებს",
        "მხოლოდ მონაცემებს წაშლის",
      ],
      1,
      "ჯერ წაშალე დამოკიდებული Books ან FK constraint.",
    ),
  },
  TK("კლასში", "ცხრილები StudentDB-ში", [
    "გახსენი <code>StudentDB</code> (sql1-დან) და შექმენი <b>Departments</b>(DepartmentID IDENTITY PK, Name NVARCHAR(100) UNIQUE NOT NULL)",
    "შექმენი <b>Students</b>: StudentID PK IDENTITY, FirstName/LastName NVARCHAR(50) NOT NULL, Email UNIQUE, BirthDate DATE, EnrollDate DEFAULT GETDATE(), IsActive BIT DEFAULT 1, GPA DECIMAL(3,2) CHECK 0–4",
    "დაამატე <b>DepartmentID</b> სვეტი და FK Departments-ზე ALTER TABLE-ით",
    "ALTER COLUMN: Email-ის ზომა გაზარდე 150 სიმბოლომდე; დაამატე და წაშალე სვეტი Phone",
    "შექმენი ორი ინდექსი: Students.LastName და Students.DepartmentID",
    "შეამოწმე ინდექსები SSMS-ში (Object Explorer → Tables → Indexes)",
    "სცადე Departments-ის წაშლა და დარწმუნდი, რომ სტუდენტების წინასწარ წაშლის გარეშე ვერ წაიშლება; შემდეგ სწორი რიგით წაშალე ორივე",
  ]),
  TK("საშინაო", "ბიბლიოთეკის მართვის სისტემა", [
    "<b>Authors:</b> AuthorID (PK), FirstName, LastName (Required), BirthDate, Nationality",
    "<b>Books:</b> BookID (PK), Title (Required, max 200), AuthorID (FK), ISBN (Unique, 13 სიმბოლო), PublishedDate, Price (2 ათწილადი ნიშნით), Genre, IsAvailable (Default: True)",
    "<b>Members:</b> MemberID (PK), FirstName, LastName (Required), Email (Unique), PhoneNumber, JoinDate (Default: მიმდინარე თარიღი), MembershipType (Default: 'Regular')",
    "ჩასაბარებელი: CREATE TABLE სამივე ცხრილისთვის, ყველა constraint, სწორი ტიპები, კომენტარებში არჩევანის ახსნა",
    "<b>Books-ზე დაამატე:</b> PageCount (INT), Language (Default: 'English')",
    "<b>Members-ზე:</b> PhoneNumber-ის ზომა გაზარდე 20 სიმბოლომდე; დაამატე Address (max 200)",
    "ინდექსები: Books.AuthorID, Members.Email, Books.Genre",
    "დაწერე SQL, რომელიც უსაფრთხოდ წაშლის Authors ცხრილს (დამოკიდებულებების გათვალისწინებით)",
  ]),
];
L.sql3 = [
  {
    h: "SQL ქუერები და ტრანზაქციები",
    b: [
      "SELECT: მონაცემების მოძებნა, ფილტრაცია, დალაგება",
      "IN, BETWEEN, LIKE",
      "INSERT, UPDATE, DELETE",
      "ტრანზაქციები: BEGIN, COMMIT, ROLLBACK",
      "პრაქტიკა ბაზაზე onlineStore",
    ],
  },
  {
    h: "SELECT",
    b: [
      "სინტაქსი: SELECT → FROM → WHERE → ORDER BY",
      "<b>*</b> — ყველა სვეტი (რეალურ კოდში არ გამოიყენო, მიუთითე სვეტები)",
      "გამოთვლითი ველები და <b>AS</b> ალიასები",
      "<b>DISTINCT</b> — დუპლიკატების გამორიცხვა",
    ],
    c: `SELECT * FROM person;
SELECT name, surname FROM person;
SELECT DISTINCT surname FROM person;
SELECT name AS first_name, DATEDIFF(YEAR, birth_date, GETDATE()) AS age
FROM person;`,
  },
  {
    h: "WHERE: ფილტრაცია",
    b: [
      "შედარება: =, &lt;&gt; (ან !=), &gt;, &lt;, &gt;=, &lt;=",
      "ლოგიკა: AND, OR, NOT (პრიორიტეტი ფრჩხილებით დაიცავი)",
      "NULL-ის შემოწმება: <b>IS NULL / IS NOT NULL</b>, არა = NULL",
    ],
    c: `SELECT * FROM customer WHERE discount > 0 AND person_id IS NOT NULL;
SELECT * FROM customer WHERE person_id IS NULL;
SELECT * FROM product WHERE price <> 3.0 OR manufacturer_id = 1;`,
  },
  {
    h: "ORDER BY და TOP",
    b: [
      "ASC (ნაგულისხმევი) და DESC; რამდენიმე სვეტით დალაგება",
      "შეიძლება ალიასით დალაგება",
      "<b>TOP (n)</b> — T-SQL ანალოგი LIMIT-ის (SQLite/MySQL-ში LIMIT)",
    ],
    c: `SELECT surname, name, birth_date FROM person
ORDER BY surname ASC, birth_date DESC;

SELECT TOP (5) id, price FROM product ORDER BY price DESC;`,
  },
  {
    h: "IN, BETWEEN, LIKE",
    b: [
      "<b>IN</b> — რამდენიმე მნიშვნელობა; NOT IN",
      "<b>BETWEEN</b> — დიაპაზონი, ზედა და ქვედა საზღვარი ჩართულია",
      "<b>LIKE</b>: % — ნებისმიერი რაოდენობის სიმბოლო, _ — ზუსტად ერთი, [ABC] — ნაკრებიდან ერთი სიმბოლო, [^ABC] — გარდა",
      "ხაფანგი თარიღებთან: DATETIME-ზე BETWEEN ‘…-12-31’ ამ დღეს 00:00-ად აღიქვამს და ბოლო დღის შეკვეთებს დაკარგავს; უკეთესია &gt;= და &lt; შემდეგი დღე",
    ],
    c: `SELECT * FROM person WHERE name IN ('John', 'Emma');
SELECT * FROM product WHERE price BETWEEN 100 AND 1000;
SELECT * FROM person WHERE surname LIKE 'Kra%';
SELECT * FROM customer_order
WHERE operation_time >= '2021-01-01' AND operation_time < '2022-01-01';`,
  },
  {
    q: Q(
      "რომელი ქუერი მოგვეცემს მომხმარებლებს მიბმული პიროვნების გარეშე?",
      [
        "WHERE person_id = NULL",
        "WHERE person_id IS NULL",
        "WHERE person_id LIKE NULL",
      ],
      1,
      "NULL-თან შედარება მხოლოდ IS NULL-ით შეიძლება.",
    ),
  },
  {
    q: Q(
      "რას დაბრუნებს LIKE '_a%'?",
      [
        'თავიდან "a"-ით დაწყებულებს',
        'ისეთებს, რომელთა მეორე სიმბოლო "a"-ა',
        'ბოლო სიმბოლო "a"-ა',
      ],
      1,
      "_ ზუსტად ერთ სიმბოლოს ცვლის.",
    ),
  },
  {
    h: "INSERT",
    b: [
      "ყოველთვის გამოიყენე სვეტების სია INSERT-ში",
      "IDENTITY სვეტი გამოიტოვე; DEFAULT სვეტი გამოტოვე ან ჩაწერე სიტყვა DEFAULT",
      "რამდენიმე სტრიქონი ერთად — უფრო სწრაფია",
      "INSERT ... SELECT — მონაცემების კოპირება სხვა ცხრილიდან",
    ],
    c: `INSERT INTO manufacturer (name) VALUES ('Sante');

INSERT INTO person (name, surname, birth_date) VALUES
  ('Nino', 'Kraveli', '2005-05-17'),
  ('Gio', 'Krasniqi', '2001-02-03');

INSERT INTO customer_backup (card_number, discount)
SELECT card_number, discount FROM customer WHERE discount > 5;`,
  },
  {
    h: "UPDATE",
    b: [
      "<b>WHERE სავალდებულოა</b> — სხვაგვარად იცვლება მთელი ცხრილი",
      "ჯერ გაუშვი SELECT იგივე WHERE-ით, შემდეგ UPDATE",
      "რამდენიმე სვეტი, გამოთვლები (price * 1.1), CASE WHEN პირობითი ლოგიკით",
      "შეზღუდვები (CHECK, FK) UPDATE-ზეც მოქმედებს",
    ],
    c: `SELECT * FROM product WHERE manufacturer_id = 3;   -- ჯერ შეამოწმე
UPDATE product SET price = price * 1.10 WHERE manufacturer_id = 3;

UPDATE customer
SET discount = CASE WHEN discount >= 15 THEN 15 ELSE discount + 5 END
WHERE person_id IS NOT NULL;`,
  },
  {
    h: "DELETE",
    b: [
      "DELETE FROM ... WHERE; <b>WHERE-ის გარეშე იშლება ყველა სტრიქონი!</b>",
      "DELETE — DML, იღებს WHERE-ს, IDENTITY-ის მიმდინარე მნიშვნელობა რჩება; TRUNCATE — DDL, სწრაფია, IDENTITY-ს თავიდან იწყებს და FK-ით მიბმულ ცხრილზე არ მუშაობს",
      "FK კავშირი: დამოკიდებული ჩანაწერები ჯერ უნდა წაიშალოს",
      "საუკეთესო პრაქტიკა: IsActive/IsDeleted ველი (soft delete) და backup წინასწარ",
    ],
    c: `DELETE FROM person WHERE id = 31;   -- ჯერ SELECT-ით შეამოწმე, ეს ის სტრიქონია, რაც შენ დაამატე
DELETE TOP (10) FROM customer_order WHERE operation_time < '2020-01-01';
TRUNCATE TABLE customer_backup;`,
  },
  {
    q: Q(
      "რით განსხვავდება TRUNCATE TABLE DELETE FROM-ისგან (WHERE-ის გარეშე)?",
      [
        "არაფერი",
        "TRUNCATE სწრაფია და IDENTITY-ს თავიდან იწყებს",
        "TRUNCATE სტრუქტურასაც შლის",
      ],
      1,
      "სტრუქტურა რჩება ორივეს შემთხვევაში.",
    ),
  },
  {
    h: "ტრანზაქციები და ACID",
    b: [
      "ტრანზაქცია — ოპერაციების ერთი ლოგიკური ერთეული: სრულად ან არაფერი",
      "<b>A</b>tomicity, <b>C</b>onsistency, <b>I</b>solation, <b>D</b>urability",
      "BEGIN TRANSACTION → ოპერაციები → COMMIT (შენახვა) ან ROLLBACK (გაუქმება)",
      "TRY...CATCH — შეცდომისას ROLLBACK; THROW ან RAISERROR შეცდომის გასაჩენად",
      "იზოლაციის დონეები: READ UNCOMMITTED, READ COMMITTED (ნაგულისხმევი), REPEATABLE READ, SERIALIZABLE",
    ],
    c: `BEGIN TRY
  BEGIN TRANSACTION;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
  IF (SELECT balance FROM accounts WHERE id = 1) < 0
    THROW 50001, 'Not enough funds', 1;
  COMMIT;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK;
  PRINT ERROR_MESSAGE();
END CATCH;`,
  },
  {
    q: Q(
      "რა მოხდება, თუ ტრანზაქციაში მეორე UPDATE შეცდომას დააბრუნებს?",
      [
        "პირველი UPDATE შეინახება",
        "ROLLBACK-ით ორივე გაუქმდება",
        "ტრანზაქცია უშეცდომოდ დასრულდება",
      ],
      1,
      "ატომურობა: ან ყველა, ან არაფერი.",
    ),
  },
  {
    h: "სასწავლო ბაზა: onlineStore",
    b: [
      "ტექნიკის მაღაზიების ქსელის ბაზა (ფასები ლარში): person, customer (card_number, discount, person_id — შეიძლება NULL), person_contact, contact_type",
      "city → street → supermarket; customer_order (operation_time, supermarket_id, customer_id)",
      "product_category → product_title; manufacturer; product (price); order_details (product_amount)",
      "სკრიპტი: CREATE DATABASE onlineStore + ცხრილები + საწყისი მონაცემები — გაუშვით SSMS-ში კლასის დაწყებამდე",
    ],
  },
  TK("კლასში", "SELECT მაგალითები onlineStore-ზე", [
    "გაუშვი განახლებული onlineStore-ის სკრიპტი (ტექნიკის მაღაზია: STEP 1 წაშლის ძველ მონაცემებს, STEP 2 ჩასვამს ახალს)",
    "1. პროდუქტის კატეგორიები (id, name), name-ით ზრდადობით",
    "2. მომხმარებლები (person_id, discount), discount &gt; 0, person_id-ით ზრდადობით",
    "3. პიროვნებები (surname, name, birth_date) დაბადებით 2000-01-01 – 2010-12-31, surname-ით ზრდადობით",
    "4. გვარი იწყება 'Kra'-ით: surname ზრდადობით, ერთნაირი გვარის შემთხვევაში — birth_date კლებადობით",
    "5. განსხვავებული გვარები (DISTINCT) ზრდადობით",
    "6. პროდუქტები (id, price) ფასით 100–1000, კლებადობით",
    "7. მწარმოებლები, სახელი იწყება 'S'-ით",
    "8. მომხმარებლები პიროვნების გარეშე (card_number, discount)",
    "9. 2021 წლის შეკვეთები (id, operation_time)",
    "10. 5 ყველაზე ძვირი პროდუქტი (TOP)",
  ]),
  TK("საშინაო", "INSERT, UPDATE, DELETE და ტრანზაქციები", [
    "<b>INSERT:</b> დაამატე 3 ახალი პროდუქტი ერთი INSERT-ით (ჯერ მოძებნე არსებული product_title და manufacturer); დაამატე პიროვნება და მისი customer",
    "<b>INSERT ... SELECT:</b> შექმენი customer_backup (SELECT INTO ან CREATE TABLE) და გადაკოპირე მომხმარებლები discount &gt; 5",
    "<b>UPDATE:</b> მწარმოებლის ყველა პროდუქტის ფასი +10% (ჯერ SELECT-ით შეამოწმე); პიროვნების გარეშე მომხმარებლებზე discount განაახლე CASE-ით",
    "<b>DELETE:</b> წაშალე მხოლოდ ის პიროვნება, რომელიც ამ დავალებაში თვითონ დაამატე (WHERE id = ...); წინასწარ შეამოწმე SELECT-ით",
    "<b>DELETE vs TRUNCATE:</b> customer_backup ცხრილზე შეადარე ორივე — რა ხდება IDENTITY-თან",
    "<b>ტრანზაქცია:</b> ერთ ტრანზაქციაში შექმენი customer_order და 2 order_details; გაუშვი ROLLBACK-ით (შეამოწმე SELECT-ით) და შემდეგ COMMIT-ით",
    "<b>TRY...CATCH:</b> დაწერე ტრანზაქცია, რომელიც FK-შეცდომას გამოიწვევს (არასწორი product_id) და ROLLBACK-ით გაუქმდება",
    "<b>ბონუსი:</b> შეკვეთაში რამდენიმე პროდუქტის დამატება და შეკვეთის წაშლა სწორი რიგით (ჯერ order_details)",
  ]),
];
L.sql4 = [
  {
    h: "ცხრილებს შორის რელაცია",
    b: [
      "რატომ მრავალი ცხრილი, ურთიერთობების ტიპები, მთლიანობა",
      "ნორმალიზაცია და ანომალიები",
      "JOIN: INNER, LEFT, RIGHT, FULL, CROSS",
      "პრაქტიკა onlineStore-ზე",
    ],
  },
  {
    h: "რატომ მრავალი ცხრილი?",
    b: [
      "<b>დუპლიკაციის თავიდან აცილება:</b> სტუდენტისა და კურსის აღწერა ერთ ცხრილში ინფორმაციას ზედმეტად იმეორებს",
      "<b>მთლიანობა:</b> ერთი ფაქტი — ერთ ადგილას",
      "<b>სიჩქარე:</b> მცირე ცხრილები, უფრო ეფექტური ინდექსები",
      "<b>ფუნქციური გამიჯვნა:</b> ერთი ოპერაცია არ ახდენს გავლენას სხვა მონაცემებზე",
    ],
  },
  {
    h: "რელაციების ტიპები",
    b: [
      "<b>Foreign Key</b> მიუთითებს მშობელი ცხრილის Primary Key-ზე; შეიძლება იყოს NULL",
      "<b>One-to-One:</b> პიროვნება ↔ პასპორტი (FK + UNIQUE)",
      "<b>One-to-Many:</b> ფაკულტეტი → სტუდენტები (ყველაზე გავრცელებული)",
      "<b>Many-to-Many:</b> სტუდენტები ↔ კურსები — შუამავალი (junction) ცხრილით",
    ],
    c: `-- One-to-One: FK + UNIQUE
CREATE TABLE passport (
  id INT PRIMARY KEY,
  person_id INT NOT NULL UNIQUE REFERENCES person(id));

-- Many-to-Many: junction table
CREATE TABLE enrollment (
  student_id INT REFERENCES student(id),
  course_id INT REFERENCES course(id),
  grade INT,
  PRIMARY KEY (student_id, course_id));`,
  },
  {
    h: "მონაცემთა მთლიანობა",
    b: [
      "<b>Domain:</b> მნიშვნელობა შეესაბამება ტიპსა და წესებს (CHECK age &gt; 0)",
      "<b>Entity:</b> PK უნიკალურია, NULL არ არის",
      "<b>Referential:</b> FK მიუთითებს არსებულ PK-ზე ან ის NULL-ია",
      "მშობელის წაშლისას შეგიძლია განსაზღვრო: NO ACTION (შეცდომა), CASCADE, SET NULL",
    ],
    c: `CREATE TABLE city (id INT PRIMARY KEY, name NVARCHAR(100));
CREATE TABLE street (
  id INT PRIMARY KEY,
  name NVARCHAR(100),
  city_id INT
    REFERENCES city(id) ON DELETE CASCADE   -- ან SET NULL / NO ACTION
);`,
  },
  {
    q: Q(
      "სტუდენტები ↔ კურსები (many-to-many). რა საჭიროა?",
      [
        "ორი FK ერთ ცხრილში (სტუდენტები)",
        "შუამავალი (junction) ცხრილი ორი FK-ით",
        "ორი იდენტური ცხრილი",
      ],
      1,
      "შუამავალ ცხრილში PK შეიძლება იყოს ორივე FK-ის კომბინაცია.",
    ),
  },
  {
    h: "ანომალიები ერთ ცხრილში",
    b: [
      "მაგალითი: Students(ID, სახელი, ფაკულტეტი, ფაკულტეტის_მისამართი)",
      "<b>Update:</b> ფაკულტეტის მისამართის შესაცვლელად ყველა სტუდენტის სტრიქონი უნდა შეიცვალოს → ინკონსისტენტობა",
      "<b>Insert:</b> ახალი ფაკულტეტის დამატება სტუდენტის გარეშე შეუძლებელია",
      "<b>Delete:</b> ფაკულტეტის ბოლო სტუდენტის წაშლა ფაკულტეტის ინფორმაციასაც წაშლის",
      "გადაწყვეტა: ნორმალიზაცია",
    ],
  },
  {
    h: "ნორმალური ფორმები: 1NF და 2NF",
    b: [
      "<b>1NF:</b> ატომური ველები, უნიკალური ჩანაწერები, განმეორებადი ჯგუფების გარეშე (ერთი სვეტის ერთი მნიშვნელობა)",
      "არასწორი: სატელეფონები = '555-1234, 555-5678'; სწორი — თითო ნომერი ცალკე სტრიქონში",
      "<b>2NF:</b> 1NF + ყველა არა-გასაღები სრულად დამოკიდებულია <b>მთლიან</b> PK-ზე (შედგენილ PK-ზე ნაწილობრივი დამოკიდებულება არ არის)",
      "მაგალითი: (კურსის_კოდი, სტუდენტი, ქულა, კურსის_სახელი) — კურსის_სახელი დამოკიდებულია მხოლოდ კურსის_კოდზე → შეიტანე ცალკე ცხრილში",
    ],
  },
  {
    h: "3NF და BCNF",
    b: [
      "<b>3NF:</b> 2NF + ტრანზიტული დამოკიდებულება არ არსებობს (არა-გასაღები არა-გასაღებზე არ დამოკიდებული)",
      "მაგალითი: Student(ID, სახელი, FacultyID, FacultyName) — FacultyName დამოკიდებულია FacultyID-ზე → ცალკე ცხრილი Faculties",
      "<b>BCNF:</b> 3NF-ის უფრო მკაცრი ვერსია — ყველა დამოკიდებულება სუპერ-გასაღებიდან",
      "პრაქტიკაში ჩვეულებრივ 3NF საკმარისია; ცხრილების გაყოფა JOIN-ების რაოდენობას ზრდის, ამიტომ ზოგჯერ შეგნებულად ვაკეთებთ დენორმალიზაციას",
    ],
  },
  {
    q: Q(
      "რომელი ნორმალური ფორმა აღმოფხვრის ტრანზიტულ დამოკიდებულებას?",
      ["1NF", "2NF", "3NF"],
      2,
      "3NF-ში არა-გასაღები არა-გასაღებზე არ უნდა იყოს დამოკიდებული.",
    ),
  },
  {
    h: "INNER JOIN",
    b: [
      "აერთიანებს მხოლოდ შესაბამის სტრიქონებს (ON პირობით)",
      "ალიასები (p, c) — მოკლეა და სავალდებულო ხდება, როცა სვეტის სახელი ორივე ცხრილშია",
      "რამდენიმე JOIN ერთ ქუერიში შეიძლება",
    ],
    c: `SELECT p.title, c.name AS category, pr.price
FROM product pr
INNER JOIN product_title p ON pr.product_title_id = p.id
INNER JOIN product_category c ON p.product_category_id = c.id
ORDER BY c.name, p.title;`,
  },
  {
    h: "LEFT / RIGHT / FULL JOIN",
    b: [
      "<b>LEFT:</b> მარცხენა ცხრილის ყველა სტრიქონი + შესაბამისები (არსებობის გარეშე NULL)",
      "<b>RIGHT:</b> მარჯვენა ცხრილის ყველა სტრიქონი; <b>FULL:</b> ორივე",
      "შებრუნებული ფილტრის პატერნი: LEFT JOIN + <b>WHERE ...IS NULL</b> — სტრიქონები შესაბამისის გარეშე",
      "RIGHT JOIN = LEFT JOIN ცხრილების ადგილების გაცვლით",
    ],
    c: `-- პიროვნებები, რომლებსაც არ აქვთ ბარათი
SELECT p.* FROM person p
LEFT JOIN customer c ON p.id = c.person_id
WHERE c.id IS NULL;

-- ყველა ქალაქი და ქუჩების რაოდენობა (0 თუ არ აქვს)
SELECT c.name, COUNT(s.id) AS street_count
FROM city c LEFT JOIN street s ON s.city_id = c.id
GROUP BY c.name;`,
  },
  {
    h: "CROSS JOIN: კარტეზიული ნამრავლი",
    b: [
      "ყველა სტრიქონი × ყველა სტრიქონი: 3 × 4 = 12",
      "ასეთი შედეგი ჩვეულებრივ სინტაქსის შეცდომაა (ON-ის გამოტოვება, FROM a, b)",
      "სასარგებლო მაგალითი: კომბინაციების გენერირება (ზომები × ფერები)",
    ],
    c: `-- საშიში (კარტეზიული):
SELECT * FROM student, faculty;

-- სწორი:
SELECT s.name, f.name
FROM student s JOIN faculty f ON s.faculty_id = f.id;`,
  },
  {
    q: Q(
      "რა დაბრუნდება: person LEFT JOIN customer ... WHERE customer.id IS NULL?",
      [
        "პიროვნებები, რომლებსაც არ აქვთ customer ჩანაწერი",
        "ყველა მომხმარებელი",
        "შეცდომა",
      ],
      0,
      "LEFT JOIN-ის შემდეგ IS NULL პოულობს შესაბამისის გარეშე სტრიქონებს.",
    ),
  },
  TK("კლასში", "INNER JOIN onlineStore-ზე", [
    "გაუშვი განახლებული onlineStore-ის სკრიპტი (თუ ჯერ არ გაგიშვია) — მასში უკვე არის Smartphones, 2021 წლის შეკვეთები და 2000–2010 წლებში დაბადებული მომხმარებლები",
    "1. პროდუქტები (id, title, price), title-ით ზრდადობით",
    "2. პროდუქტები (id, title, category, price), category და title ზრდადობით",
    "3. ქუჩები და მათი ქალაქები (city, street)",
    "4. სუპერმარკეტები სრული მისამართით (supermarket, city, street, house_number)",
    "5. 'Smartphones' კატეგორიის პროდუქტები (title, manufacturer, price), ფასის კლებადობით",
    "6. მომხმარებლები პიროვნების მონაცემებით (surname, name, card_number, discount), discount &gt;= 10",
    "7. თბილისის სუპერმარკეტების შეკვეთების დეტალები (order_id, operation_time, supermarket, title, product_amount) — 4 ცხრილის შეერთებით",
    "8. პროდუქტები (title, price), რომლებიც შეძენილია 2000–2010 წლებში დაბადებული მომხმარებლების მიერ (5 ცხრილი)",
  ]),
  TK("საშინაო", "OUTER JOIN და ნორმალიზაცია", [
    "1. პროდუქტები (category, product), რომლებიც არც ერთ შეკვეთაში არ გვხვდება",
    "2. მომხმარებლები (card_number, discount), რომლებსაც არ აქვთ შეკვეთა (LEFT JOIN)",
    "3. ყველა პიროვნება და card_number (NULL თუ არ აქვს)",
    "4. პროდუქტის კატეგორიები, რომლებშიც არც ერთი პროდუქტი არ არის: ჯერ RIGHT JOIN-ით, შემდეგ LEFT JOIN-ით",
    "5. ყველა ქალაქისთვის ქუჩების რაოდენობა (0 თუ არ აქვს), street_count კლებადობით",
    "6. ყველა contact_type და გამოყენებების რაოდენობა person_contact-ში (0 თუ არ არის გამოყენებული)",
    "7. ნორმალიზაცია: ცხრილი OrderLines(OrderID, OrderDate, CustomerID, CustomerName, CustomerCity, ProductID, ProductName, CategoryName, Quantity, UnitPrice) გადაყვანე 3NF-ში: აღნიშნე ფუნქციური დამოკიდებულებები, დაწერე CREATE TABLE PK/FK-ებით",
    "8. ER დიაგრამა შენი 3NF სქემისთვის და ორი ანომალიის მაგალითი საწყისი ცხრილიდან",
  ]),
];
L.sql5 = [
  {
    h: "აგრეგაციის ფუნქციები და SubQueries",
    b: [
      "COUNT, SUM, AVG, MIN, MAX",
      "GROUP BY და HAVING",
      "Subquery: ტიპები, EXISTS, ANY/ALL, კორელირებული",
      "პრაქტიკა onlineStore-ზე",
    ],
  },
  {
    h: "COUNT",
    b: [
      "<b>COUNT(*)</b> — ყველა სტრიქონი, NULL-ების ჩათვლით",
      "<b>COUNT(სვეტი)</b> — მხოლოდ არა-NULL მნიშვნელობები",
      "<b>COUNT(DISTINCT სვეტი)</b> — უნიკალურები",
    ],
    c: `SELECT COUNT(*) AS all_cards,
       COUNT(person_id) AS with_person,        -- NULL-ები არ ითვლება
       COUNT(DISTINCT discount) AS discount_kinds
FROM customer;`,
  },
  {
    h: "SUM, AVG, MIN, MAX",
    b: [
      "ყველა იგნორირებს NULL-ს; თუ ყველა NULL-ია — შედეგიც NULL",
      "SUM, AVG — მხოლოდ რიცხვებზე; MIN, MAX — რიცხვებიც, თარიღებიც, სტრინგებიც",
      "<b>ხაფანგი:</b> INT სვეტზე AVG მთელ რიცხვს დააბრუნებს (წილადი ნაწილი იკარგება) — გამოიყენე CAST AS DECIMAL",
    ],
    c: `SELECT SUM(price) AS total, AVG(price) AS avg_price,
       MIN(price) AS cheapest, MAX(price) AS priciest
FROM product;

SELECT AVG(CAST(product_amount AS DECIMAL(10,2))) AS avg_units
FROM order_details;`,
  },
  {
    h: "GROUP BY",
    b: [
      "აჯგუფებს სტრიქონებს ერთი ან მეტი სვეტის მიხედვით, აგრეგაცია თითო ჯგუფზე",
      "<b>წესი:</b> SELECT-ში ყველა არააგრეგირებული სვეტი უნდა იყოს GROUP BY-ში",
      "WHERE ფილტრავს სტრიქონებს დაჯგუფებამდე",
      "თარიღიდან წელი: GROUP BY YEAR(operation_time)",
    ],
    c: `SELECT manufacturer_id, COUNT(*) AS product_count, AVG(price) AS avg_price
FROM product
GROUP BY manufacturer_id
ORDER BY product_count DESC;

SELECT YEAR(operation_time) AS yr, COUNT(*) AS orders_count
FROM customer_order
GROUP BY YEAR(operation_time) ORDER BY yr;`,
  },
  {
    h: "HAVING და WHERE",
    b: [
      "<b>WHERE</b> — ფილტრავს სტრიქონებს დაჯგუფებამდე, აგრეგაციას ვერ იყენებს",
      "<b>HAVING</b> — ფილტრავს ჯგუფებს დაჯგუფების შემდეგ, აგრეგაციას იყენებს",
      "შესრულების რიგი: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "რჩევა: წინასწარ შეამცირე სტრიქონები WHERE-ით (უფრო სწრაფია)",
    ],
    c: `SELECT supermarket_id, COUNT(*) AS order_count
FROM customer_order
WHERE operation_time >= '2021-01-01'      -- სტრიქონები
GROUP BY supermarket_id
HAVING COUNT(*) > 5;                       -- ჯგუფები`,
  },
  {
    q: Q(
      "რომელი ქუერი არის სწორი?",
      [
        "WHERE AVG(price) > 100",
        "HAVING AVG(price) > 100 (GROUP BY-ს შემდეგ)",
        "GROUP BY AVG(price)",
      ],
      1,
      "აგრეგაციის ფუნქცია WHERE-ში არ შეიძლება.",
    ),
  },
  {
    q: Q(
      "customer ცხრილის person_id სვეტში 7 NULL-ია 26 სტრიქონიდან. რას დააბრუნებს COUNT(person_id)?",
      ["26", "19", "7"],
      1,
      "COUNT(სვეტი) NULL-ებს არ ითვლის.",
    ),
  },
  {
    h: "Subquery: ტიპები",
    b: [
      "Subquery — ქუერი ქუერის შიგნით; მისი შედეგი გარე ქუერში გამოიყენება",
      "<b>სკალარული:</b> ერთი მნიშვნელობა (=, &gt;, &lt;)",
      "<b>სვეტოვანი:</b> ერთი სვეტი, მრავალი სტრიქონი (IN)",
      "<b>ცხრილოვანი:</b> დროებითი ცხრილი FROM-ში (ალიასი სავალდებულოა)",
    ],
    c: `-- სკალარული
SELECT id, price FROM product WHERE price > (SELECT AVG(price) FROM product);

-- სვეტოვანი
SELECT id, card_number FROM customer
WHERE id IN (SELECT customer_id FROM customer_order);

-- ცხრილოვანი (FROM-ში)
SELECT t.manufacturer_id, t.cnt
FROM (SELECT manufacturer_id, COUNT(*) AS cnt FROM product GROUP BY manufacturer_id) AS t
WHERE t.cnt >= 2;`,
  },
  {
    h: "კორელირებული Subquery და განთავსება",
    b: [
      "შეიძლება WHERE-ში, FROM-ში, SELECT-ში",
      "<b>კორელირებული</b> იყენებს გარე ქუერის სვეტს — ისრულება თითოეული გარე სტრიქონისთვის",
      "რანგირება: COUNT(*) + 1 კორელაციით",
    ],
    c: `-- ყველაზე ძვირი პროდუქტი თითო კატეგორიაში (კორელირებული)
SELECT pt.title, pr.price
FROM product pr JOIN product_title pt ON pr.product_title_id = pt.id
WHERE pr.price = (
  SELECT MAX(pr2.price) FROM product pr2
  JOIN product_title pt2 ON pr2.product_title_id = pt2.id
  WHERE pt2.product_category_id = pt.product_category_id);

-- SELECT-ში: თითო შეკვეთაში ერთეულების რაოდენობა
SELECT o.id, (SELECT SUM(product_amount) FROM order_details d WHERE d.customer_order_id = o.id) AS units
FROM customer_order o;`,
  },
  {
    h: "IN, EXISTS, ANY / ALL",
    b: [
      "<b>IN / NOT IN</b> — მნიშვნელობა სიაში",
      "<b>EXISTS / NOT EXISTS</b> — არსებობს თუ არა სტრიქონი (დიდ ცხრილებზე უფრო სწრაფი)",
      "<b>ANY / ALL</b> — შედარება ნებისმიერთთან / ყველასთან",
      "<b>NOT IN + NULL — ხაფანგი:</b> თუ შიგა ქუერში ერთი NULL არის, შედეგი ცარიელია! გამოიყენე NOT EXISTS ან WHERE ... IS NOT NULL",
    ],
    c: `-- პროდუქტები, რომლებიც არასდროს გაიყიდა 
SELECT p.id, p.price FROM product p
WHERE NOT EXISTS (SELECT 1 FROM order_details d WHERE d.product_id = p.id);

-- კავშირი ერთი NULL-ით — თითქოს შედეგი როდეს არ დაბრუნდება:
SELECT * FROM person WHERE id NOT IN (SELECT person_id FROM customer);   -- არასწორი
SELECT * FROM person WHERE id NOT IN (SELECT person_id FROM customer WHERE person_id IS NOT NULL);`,
  },
  {
    h: "Subquery vs JOIN და CTE",
    b: [
      "ზოგჯერ ორივე იგივე შედეგს იძლევა, გადაწყვეტა კითხვადობაზეა დამოკიდებული",
      "Subquery: EXISTS/NOT EXISTS, სკალარული შედარება; JOIN: მრავალი სვეტის დაბრუნება, მრავალცხრილიანი ქუერი",
      "რთული ქუერი დაშალე <b>CTE</b>-ებით (WITH), რომ კითხვადი იყოს",
      "ჯერ შიგა ქუერი გაუშვი ცალკე",
    ],
    c: `WITH avg_all AS (SELECT AVG(price) AS p FROM product)
SELECT pr.id, pr.price
FROM product pr CROSS JOIN avg_all
WHERE pr.price > avg_all.p
ORDER BY pr.price, pr.id;`,
  },
  {
    q: Q(
      "რას აკეთებს NOT IN (SELECT person_id FROM customer), თუ სვეტში NULL არის?",
      [
        "შედეგს სწორად დაბრუნებს",
        "ცარიელ შედეგს დაბრუნებს",
        "შეცდომას გამოიძახებს",
      ],
      1,
      "გამოიყენე NOT EXISTS ან გაფილტრე NULL-ები.",
    ),
  },
  {
    q: Q(
      "როდის ისრულება კორელირებული subquery?",
      ["ერთხელ მთლიან ქუერზე", "თითოეული გარე სტრიქონისთვის", "არასდროს"],
      1,
      "დამოუკიდებელი subquery ერთხელ სრულდება, კორელირებული — თითო სტრიქონზე.",
    ),
  },
  TK("კლასში", "აგრეგაცია და GROUP BY", [
    "გაუშვი განახლებული onlineStore-ის სკრიპტი (ტექნიკის მაღაზია: STEP 1 წაშლის ძველ მონაცემებს, STEP 2 ჩასვამს ახალს)",
    "1. მწარმოებლები პროდუქტების რაოდენობით (manufacturer | product_count), კლებადობით",
    "2. თითოეული discount-ისთვის მომხმარებლების რაოდენობა",
    "3. კატეგორიის მინიმალური, მაქსიმალური, საშუალო ფასი (min_price, max_price, avg_price)",
    "4. მწარმოებლები, რომლებსაც 5 ან მეტი პროდუქტი აქვთ (HAVING)",
    "5. თითოეული წლისთვის შეკვეთებების რაოდენობა (YEAR)",
    "6. შეკვეთებები: სხვადასხვა პროდუქტის რაოდენობა და ერთეულების ჯამი, მხოლოდ ჯამი ≥ 5",
    "7. დაბადების წლის მიხედვით პიროვნებების რაოდენობა, მხოლოდ იმ წლებში, როცა ერთზე მეტი დაიბადა",
    "8. გვარები, რომლებიც მეორდება (person_count ≥ 2) + თარიღი earliest_birth_date",
  ]),
  TK("საშინაო", "Outer join აგრეგაციით, Subqueries და Join with grouping", [
    "<b>Outer join:</b> ყველა პროდუქტი — orders_count და units_sold (0 თუ არ გაიყიდა)",
    "<b>Outer join:</b> ყველა სუპერმარკეტი — orders_count და avg_order_value (COALESCE)",
    "<b>Outer join:</b> პიროვნებები contact_count-ით (მხოლოდ &lt; 2)",
    "<b>Subquery:</b> პროდუქტები, რომელთა ფასი საშუალოზე მეტია",
    "<b>Subquery:</b> პროდუქტები, რომლებიც არასდროს გაიყიდა (NOT IN და NOT EXISTS — ორივე)",
    "<b>Subquery:</b> მომხმარებლები, რომლებმაც შეიძინეს Smartphones კატეგორიის პროდუქტი (IN ან EXISTS)",
    "<b>Subquery:</b> შეკვეთები, რომლებიც ყველაზე ძვირ პროდუქტს შეიცავს",
    "<b>Subquery:</b> მომხმარებლები, რომელთა ფასდაკლება საშუალოზე მეტია",
    "<b>Join with grouping:</b> თითოეული პიროვნების დახარჯული თანხა, თითოეული სუპერმარკეტის შემოსავალი, თითოეული მწარმოებლის გაყიდული ერთეულები (ფასდაკლების გარეშე)",
    "<b>ბონუსი:</b> კატეგორიების პროდუქტების რაოდენობა; ქალაქები, სადაც სუპერმარკეტია",
  ]),
];
function slidesOf(l) {
  if (L[l.id]) return L[l.id];
  return [{ h: l.t, b: ["ლექციის გეგმა:"].concat(l.tp) }].concat(
    l.tp.map((x) => ({ h: x, b: ["შინაარსი მალე დაემატება"] })),
  );
}
const $ = (s) => document.querySelector(s),
  app = $("#app");
const sv = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  },
  ld = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
const done = () => {
  try {
    return JSON.parse(ld("done") || "[]");
  } catch (e) {
    return [];
  }
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const CSK = new Set(
  "public private protected internal class struct interface enum static void override virtual abstract sealed readonly async new var int string decimal bool double float long char object namespace using get set this null true false base partial const out ref in is as typeof default record init required".split(
    " ",
  ),
);
const CSC = new Set(
  "if else foreach for while do return try catch finally throw await switch case break continue yield".split(
    " ",
  ),
);
const SQO = new Set(
  "AND OR NOT LIKE IN BETWEEN IS EXISTS ANY ALL SOME NULL".split(" "),
);
const SQF = new Set(
  "COUNT SUM AVG MIN MAX GETDATE YEAR MONTH DAY DATEDIFF DATEADD COALESCE ISNULL CAST CONVERT ROUND LEN UPPER LOWER SCOPE_IDENTITY ERROR_MESSAGE RANK ROW_NUMBER OVER OBJECT_ID".split(
    " ",
  ),
);
const SQK = new Set(
  "SELECT FROM WHERE GROUP BY ORDER HAVING JOIN INNER LEFT RIGHT FULL OUTER CROSS ON AS DISTINCT TOP INSERT INTO VALUES UPDATE SET DELETE CREATE ALTER DROP TABLE DATABASE INDEX CLUSTERED NONCLUSTERED UNIQUE PRIMARY KEY FOREIGN REFERENCES CONSTRAINT DEFAULT CHECK IDENTITY ADD COLUMN TRUNCATE BEGIN END TRANSACTION TRAN COMMIT ROLLBACK TRY CATCH THROW DECLARE PRINT IF ELSE WHILE CASE WHEN THEN WITH UNION ASC DESC USE GO LOG FILE FILENAME NAME SIZE MAXSIZE FILEGROWTH MODIFY RECOVERY SIMPLE SINGLE_USER MULTI_USER IMMEDIATE AUTO_SHRINK OFF ON INT BIGINT SMALLINT TINYINT BIT DATE DATETIME DATETIME2 TIME DECIMAL NUMERIC FLOAT REAL NVARCHAR VARCHAR NCHAR CHAR TEXT MONEY UNIQUEIDENTIFIER XML FILEGROUP TO PERCENT NOLOCK FOR".split(
    " ",
  ),
);
const reCS =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(\$?"(?:[^"\\\n]|\\.)*")|(@{1,2}[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?[mMfFdD]?\b)|([A-Za-z_]\w*)|([\s\S])/g;
const reSQL =
  /(--[^\n]*|\/\*[\s\S]*?\*\/)|(N?'(?:[^'\n]|'')*')|(@{1,2}[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g;
const reSH =
  /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|(-{1,2}[A-Za-z][\w-]*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w-]*)|([\s\S])/g;
function lang(c) {
  if (
    /^\s*(dotnet |Scaffold-DbContext|Add-Migration|Update-Database)/m.test(c) &&
    !/\b(public|class|var|await|new)\b/.test(c)
  )
    return "sh";
  if (
    /\b(public|protected|private|class|namespace|using|var|await|async|new)\b|=>|db\.|mb\./.test(
      c,
    )
  )
    return "cs";
  return "sql";
}
function hl(c, lg) {
  const re = lg === "sql" ? reSQL : lg === "sh" ? reSH : reCS;
  re.lastIndex = 0;
  let o = "",
    m,
    prev = "",
    pe = 0;
  const sp = (k, t) => '<span class="t-' + k + '">' + esc(t) + "</span>";
  while ((m = re.exec(c))) {
    const t = m[0];
    if (m[1]) o += sp("cm", t);
    else if (m[2]) o += sp("st", t);
    else if (m[3]) o += sp("va", t);
    else if (m[4]) o += sp("nu", t);
    else if (m[5]) {
      let k = "";
      const nx = c[m.index + t.length],
        pv = c[m.index - 1];
      if (lg === "sql") {
        const u = t.toUpperCase();
        k = SQO.has(u) ? "op" : SQF.has(u) ? "fn" : SQK.has(u) ? "kw" : "";
      } else if (lg === "sh") {
        k =
          /^(dotnet|ef|Scaffold-DbContext|Add-Migration|Update-Database|Remove-Migration|Script-Migration)$/.test(
            t,
          )
            ? "me"
            : "";
      } else {
        if (CSC.has(t)) k = "ctl";
        else if (CSK.has(t)) k = "kw";
        else if (/^[A-Z]/.test(t)) {
          const pc = c.slice(0, m.index).trimEnd().slice(-1),
            adj = /^[\s>?\]\[]*$/.test(c.slice(pe, m.index)) && prev;
          if (nx === "(") k = prev === "new" ? "ty" : "me";
          else if (pv === ".") k = "va";
          else if (pc === ":" || pc === "<" || pc === "," || pc === "[")
            k = "ty";
          else if (
            adj &&
            (/^(int|string|decimal|bool|double|float|long|char|object|var)$/.test(
              prev,
            ) ||
              /^[A-Z]/.test(prev))
          )
            k = "va";
          else k = "ty";
        } else k = "va";
      }
      o += k ? sp(k, t) : esc(t);
      prev = t;
      pe = m.index + t.length;
    } else o += esc(t);
  }
  return o;
}
function codeBlock(c) {
  const lg = lang(c),
    nm = { cs: "Program.cs", sql: "SQLQuery1.sql", sh: "Terminal" }[lg];
  return (
    '<div class="code ' +
    lg +
    '"><div class="ct">' +
    nm +
    "</div><pre><code>" +
    hl(c, lg)
      .split("\n")
      .map((l) => '<span class="l">' + l + "</span>")
      .join("") +
    "</code></pre></div>"
  );
}
let pvNext = false;
function fallback(list) {
  const ids = allTasks()
    .filter((t) => list.some((x) => x.h === t.h && x.lec === t.lec))
    .map((t) => t.id);
  sel = new Set(ids);
  toast(
    "პირდაპირი ჩამოტვირთვა ამ რეჟიმში მიუწვდომელია — იხსნება დასაბეჭდი ვერსია (Export → PDF)",
  );
  pv = true;
  if (location.hash === "#tasks") tasks();
  else {
    pvNext = true;
    location.hash = "#tasks";
  }
}
const all = SYL.flatMap((s) => s.items);
function theme(t) {
  document.documentElement.dataset.theme = t;
  sv("theme", t);
}
{
  const t = ld("theme");
  if (t) document.documentElement.dataset.theme = t;
}
$("#th").onclick = () => {
  const d =
    document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
  theme(d === "dark" ? "light" : "dark");
};
function home() {
  const d = done();
  app.innerHTML =
    `<div class="hero"><h1>SQL და Entity Framework Core</h1><p>ინტერაქტიული კურსი: სლაიდები, კოდის მაგალითები და ქვიზები. აირჩიე ლექცია სილაბუსიდან.</p><div class="bar"><i style="width:${(d.length / all.length) * 100}%"></i></div><small>დასრულებულია ${d.length} / ${all.length}</small></div>` +
    SYL.map(
      (s) =>
        `<h2>${s.sec}</h2><div class="list">${s.items.map((l, i) => `<a class="lec" href="#${l.id}"><b><span>${i + 1}. ${l.t}</span><span class="tag ${d.includes(l.id) ? "ok" : ""}">${d.includes(l.id) ? "✓ დასრულდა" : L[l.id] ? "მზადაა" : "მალე"}</span></b><small>${l.tp.join(" · ")}</small></a>`).join("")}</div>`,
    ).join("");
}
function lecture(id) {
  const l = all.find((x) => x.id === id);
  if (!l) return home();
  const S = slidesOf(l),
    n = S.length;
  let i = +(ld("pos_" + id) || 0);
  if (i >= n) i = 0;
  const idx = all.indexOf(l),
    nx = all[idx + 1];
  function draw() {
    sv("pos_" + id, i);
    const s = S[i];
    let body = "";
    if (s.t) {
      body = `<div class="slide"><span class="tag ok">${s.t.k}</span><h2>${s.t.h}</h2><button class="dl noprint">⬇ Word</button>${s.t.s.map((x) => `<label class="step"><input type="checkbox"><span>${x}</span></label>`).join("")}</div>`;
    } else if (s.q) {
      const q = s.q;
      body = `<div class="slide"><h2>ქვიზი</h2><p><b>${q.q}</b></p>${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join("")}<div class="ex" id="ex"></div></div>`;
    } else
      body = `<div class="slide"><h2>${s.h}</h2><ul>${s.b.map((x) => `<li>${x}</li>`).join("")}</ul>${s.c ? codeBlock(s.c) : ""}</div>`;
    app.innerHTML = `<a class="crumb" href="#home">← სილაბუსი</a><h3>${l.t}</h3><div class="bar"><i style="width:${((i + 1) / n) * 100}%"></i></div>${body}<div class="nav"><button id="pv" ${i ? "" : "disabled"}>← წინა</button><small>${i + 1} / ${n}</small>${i < n - 1 ? '<button class="p" id="nxt">შემდეგი →</button>' : `<button class="p" id="fin">დასრულება ✓</button>`}<button id="fs">⛶</button></div>`;
    $("#pv").onclick = () => {
      i--;
      draw();
    };
    if ($("#nxt"))
      $("#nxt").onclick = () => {
        i++;
        draw();
      };
    if ($("#fin"))
      $("#fin").onclick = () => {
        const d = done();
        if (!d.includes(id)) d.push(id);
        sv("done", JSON.stringify(d));
        sv("pos_" + id, 0);
        location.hash = nx ? nx.id : "home";
      };
    $("#fs").onclick = () =>
      document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen &&
          document.documentElement.requestFullscreen();
    if (s.t && $(".dl"))
      $(".dl").onclick = () =>
        saveWord(
          [{ lec: l.t, k: s.t.k, h: s.t.h, s: s.t.s }],
          "task-" + id + "-" + i,
        );
    if (s.q)
      document.querySelectorAll(".opt").forEach(
        (b) =>
          (b.onclick = () => {
            const k = +b.dataset.k;
            document
              .querySelectorAll(".opt")
              .forEach((x) => x.classList.remove("ok", "no"));
            b.classList.add(k === s.q.a ? "ok" : "no");
            $("#ex").textContent =
              (k === s.q.a ? "სწორია! " : "სცადე თავიდან. ") +
              (k === s.q.a ? s.q.e : "");
          }),
      );
  }
  window.onkey = (e) => {
    if (e.key === "ArrowRight" && $("#nxt")) $("#nxt").click();
    if (e.key === "ArrowLeft" && $("#pv")) $("#pv").click();
  };
  draw();
}
document.addEventListener("keydown", (e) => window.onkey && window.onkey(e));

const allTasks = () =>
  all.flatMap((l) =>
    (L[l.id] || [])
      .filter((s) => s.t)
      .map((s, i) => ({
        id: l.id + "-" + i,
        lec: l.t,
        k: s.t.k,
        h: s.t.h,
        s: s.t.s,
      })),
  );
let sel = new Set(),
  pv = false;
const X = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const F =
  '<w:rFonts w:ascii="Sylfaen" w:hAnsi="Sylfaen" w:cs="Sylfaen" w:eastAsia="Sylfaen"/>';
const R = (t, b, c, sz) =>
  `<w:r><w:rPr>${c ? '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>' : F}${b ? "<w:b/>" : ""}${sz ? '<w:sz w:val="' + sz + '"/>' : ""}</w:rPr><w:t xml:space="preserve">${X(t)}</w:t></w:r>`;
function runs(html) {
  const d = new DOMParser().parseFromString("<p>" + html + "</p>", "text/html")
    .body.firstChild;
  let o = "";
  const w = (n, b, c) => {
    if (n.nodeType === 3) {
      if (n.textContent) o += R(n.textContent, b, c);
      return;
    }
    const nb = b || n.nodeName === "B",
      nc = c || n.nodeName === "CODE";
    n.childNodes.forEach((k) => w(k, nb, nc));
    if (n.nodeName === "A" && n.href) o += R(" (" + n.href + ")", nb, nc);
  };
  d.childNodes.forEach((k) => w(k, 0, 0));
  return o;
}
function toast(m) {
  const t = document.createElement("div");
  t.textContent = m;
  t.style.cssText =
    "position:fixed;bottom:calc(20px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);background:var(--ac);color:#fff;padding:8px 16px;border-radius:10px;z-index:9";
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
async function saveWord(list, name) {
  if (!window.JSZip) {
    toast("ბიბლიოთეკა ვერ ჩაიტვირთა");
    return;
  }
  const d = window.claude ? await claude.use("downloads") : null;
  if (window.claude && !d) {
    fallback(list);
    return;
  }
  const H = (t, sz) =>
    `<w:p><w:pPr><w:spacing w:before="200" w:after="80"/></w:pPr>${R(t, 1, 0, sz)}</w:p>`;
  let body = "";
  list.forEach((t, ti) => {
    body +=
      H(t.lec, 30) +
      H(t.k + ": " + t.h, 26) +
      t.s
        .map(
          (x, i) =>
            `<w:p><w:pPr><w:spacing w:after="80"/><w:ind w:left="360" w:hanging="360"/></w:pPr>${R(i + 1 + ". ")}${runs(x)}</w:p>`,
        )
        .join("") +
      (ti < list.length - 1
        ? '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'
        : "");
  });
  const hd = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    z = new JSZip();
  z.file(
    "[Content_Types].xml",
    hd +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
  );
  z.file(
    "_rels/.rels",
    hd +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
  );
  z.file(
    "word/document.xml",
    hd +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      body +
      "</w:body></w:document>",
  );
  try {
    const blob = await z.generateAsync({ type: "blob" });
    if (d) await d.save({ filename: name + ".docx", data: blob });
    else {
      const u = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = u;
      a.download = name + ".docx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4000);
    }
  } catch (e) {
    if (!e || e.code !== "declined") toast("ჩამოტვირთვა ვერ მოხერხდა");
  }
}
function tasks() {
  const T = allTasks();
  if (pv) {
    const list = T.filter((t) => sel.has(t.id));
    app.innerHTML = `<div class="noprint"><button id="bk">← უკან</button> <small>PDF-ისთვის გამოიყენე არტეფაქტის <b>Export → PDF</b></small></div><div class="doc">${list.map((t) => `<h2>${t.lec}</h2><h3>${t.k}: ${t.h}</h3><ol>${t.s.map((x) => `<li>${x}</li>`).join("")}</ol>`).join("<hr>")}</div>`;
    $("#bk").onclick = () => {
      pv = false;
      tasks();
    };
    return;
  }
  app.innerHTML = `<a class="crumb" href="#home">← სილაბუსი</a><h2>დავალებები</h2><p class="ex">აირჩიე დავალებები, ჩამოტვირთე Word-ში (.docx) ან გახსენი PDF-ისთვის.</p><div class="sel"><button id="sa">ყველას არჩევა</button><button id="sn">გასუფთავება</button></div><div class="list">${T.map((t) => `<label class="lec pick"><input type="checkbox" data-i="${t.id}" ${sel.has(t.id) ? "checked" : ""}><span><b>${t.lec}</b><small>${t.k}: ${t.h}</small></span></label>`).join("")}</div><div class="nav"><button class="p" id="wd">⬇ Word (.docx)</button><button id="pd">📄 PDF</button></div>`;
  document.querySelectorAll(".pick input").forEach(
    (c) =>
      (c.onchange = () => {
        c.checked ? sel.add(c.dataset.i) : sel.delete(c.dataset.i);
      }),
  );
  $("#sa").onclick = () => {
    T.forEach((t) => sel.add(t.id));
    tasks();
  };
  $("#sn").onclick = () => {
    sel.clear();
    tasks();
  };
  const pick = () => {
    const l = T.filter((t) => sel.has(t.id));
    if (!l.length) toast("აირჩიე მინიმუმ ერთი დავალება");
    return l;
  };
  $("#wd").onclick = () => {
    const l = pick();
    if (l.length) saveWord(l, "tasks");
  };
  $("#pd").onclick = () => {
    if (pick().length) {
      pv = true;
      tasks();
    }
  };
}
function route() {
  window.onkey = null;
  const h = location.hash.slice(1) || "home";
  h === "home"
    ? home()
    : h === "tasks"
      ? ((pv = pvNext), (pvNext = false), tasks())
      : lecture(h);
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
