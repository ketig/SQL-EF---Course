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
const hl = (c) =>
  esc(c)
    .replace(
      /\b(SELECT|TOP|FROM|WHERE|ORDER BY|DESC|CREATE|TABLE|INT|PRIMARY KEY|NOT NULL|NVARCHAR|UPDATE|SET|public|class|override|void|protected)\b/g,
      '<span class="k">$1</span>',
    )
    .replace(/"[^"]*"/g, (m) => '<span class="s">' + m + "</span>");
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
    if (s.q) {
      const q = s.q;
      body = `<div class="slide"><h2>ქვიზი</h2><p><b>${q.q}</b></p>${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join("")}<div class="ex" id="ex"></div></div>`;
    } else
      body = `<div class="slide"><h2>${s.h}</h2><ul>${s.b.map((x) => `<li>${x}</li>`).join("")}</ul>${s.c ? `<pre><code>${hl(s.c)}</code></pre>` : ""}</div>`;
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
function route() {
  window.onkey = null;
  const h = location.hash.slice(1) || "home";
  h === "home" ? home() : lecture(h);
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
