using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using SuperVPSServers.Models;

namespace SuperVPSServers.Controllers;

public class HomeController : Controller
{
    private static HomeViewModel BuildHomeViewModel(InquiryFormModel? inquiry = null) => new()
    {
        VpsPlans = VpsData.VpsPlans,
        CalculatorPlans = VpsData.CalculatorPlans,
        KeyFeatures = VpsData.KeyFeatures,
        SecurityReliability = VpsData.SecurityReliability,
        GlanceSpecs = VpsData.GlanceSpecs,
        WhatsIncluded = VpsData.WhatsIncluded,
        WhoIsItFor = VpsData.WhoIsItFor,
        ComparisonRows = VpsData.ComparisonRows,
        Faqs = VpsData.VpsFaqs,
        InternationalClients = VpsData.InternationalClients,
        IndianClients = VpsData.IndianClients,
        Inquiry = inquiry ?? new InquiryFormModel()
    };

    private static ServerManagementViewModel BuildServerManagementViewModel(ManagementFormModel? form = null) => new()
    {
        CareCards = VpsData.MgmtCareCards,
        WhoCards = VpsData.MgmtWhoCards,
        WhyCards = VpsData.MgmtWhyCards,
        Faqs = VpsData.MgmtFaqs,
        Form = form ?? new ManagementFormModel()
    };

    private static ServerMigrationViewModel BuildServerMigrationViewModel(MigrationFormModel? form = null) => new()
    {
        FearCards = VpsData.FearCards,
        SupportedWorkloads = VpsData.SupportedWorkloads,
        Runbooks = VpsData.MigrationRunbooks,
        Steps = VpsData.MigrationSteps,
        Faqs = VpsData.MigrationFaqs,
        Form = form ?? new MigrationFormModel()
    };

    [HttpGet("/")]
    [HttpGet("/VpsServers")]
    public IActionResult Index()
    {
        ViewData["Title"] = "Enterprise KVM VPS Hosting - SuperVPSServers.com";
        ViewData["ActiveNav"] = "vps";
        return View(BuildHomeViewModel());
    }

    [HttpPost("/Home/SubmitInquiry")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitInquiry(InquiryFormModel inquiry)
    {
        if (!ModelState.IsValid)
        {
            ViewData["Title"] = "Enterprise KVM VPS Hosting - SuperVPSServers.com";
            ViewData["ActiveNav"] = "vps";
            ViewData["ScrollTo"] = "#get-started";
            return View("Index", BuildHomeViewModel(inquiry));
        }

        TempData["HomeInquirySuccessName"] = inquiry.Name;
        TempData["HomeInquirySuccessEmail"] = inquiry.Email;
        return Redirect("/#get-started");
    }

    [HttpGet("/ServerManagement")]
    public IActionResult ServerManagement()
    {
        ViewData["Title"] = "24×7 VPS Server Management - SuperVPSServers.com";
        ViewData["ActiveNav"] = "management";
        return View(BuildServerManagementViewModel());
    }

    [HttpPost("/ServerManagement")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitManagement(ManagementFormModel form)
    {
        if (!ModelState.IsValid)
        {
            ViewData["Title"] = "24×7 VPS Server Management - SuperVPSServers.com";
            ViewData["ActiveNav"] = "management";
            ViewData["ScrollTo"] = "#management-form";
            return View("ServerManagement", BuildServerManagementViewModel(form));
        }

        TempData["MgmtSuccessName"] = form.Name;
        TempData["MgmtSuccessEmail"] = form.Email;
        TempData["MgmtSuccessPhone"] = form.Phone;
        TempData["MgmtSuccessLevel"] = form.SupportLevel;
        return Redirect("/ServerManagement#management-form");
    }

    [HttpGet("/ServerMigration")]
    public IActionResult ServerMigration()
    {
        ViewData["Title"] = "Zero-Downtime VPS Server Migration - SuperVPSServers.com";
        ViewData["ActiveNav"] = "migration";
        return View(BuildServerMigrationViewModel());
    }

    [HttpPost("/ServerMigration")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitMigration(MigrationFormModel form)
    {
        if (!ModelState.IsValid)
        {
            ViewData["Title"] = "Zero-Downtime VPS Server Migration - SuperVPSServers.com";
            ViewData["ActiveNav"] = "migration";
            ViewData["ScrollTo"] = "#migration-form";
            return View("ServerMigration", BuildServerMigrationViewModel(form));
        }

        TempData["MigrSuccessName"] = form.FullName;
        TempData["MigrSuccessEmail"] = form.Email;
        TempData["MigrSuccessHost"] = string.IsNullOrWhiteSpace(form.CurrentHost) ? form.ServerType : form.CurrentHost;
        TempData["MigrSuccessPlatform"] = form.Platform;
        TempData["MigrSuccessSize"] = form.DataSizeGb ?? "";
        return Redirect("/ServerMigration#migration-form");
    }

    [HttpGet("/Contact")]
    public IActionResult Contact(string? service, string? specs, string? price, string? currency, string? billing)
    {
        ViewData["Title"] = "Contact & 24×7 Support - SuperVPSServers.com";
        ViewData["ActiveNav"] = "contact";

        var resolvedCurrency = string.IsNullOrWhiteSpace(currency) ? "INR" : currency.ToUpperInvariant();
        var isYearly = string.Equals(billing, "yearly", StringComparison.OrdinalIgnoreCase);
        var periodLabel = isYearly ? "year" : "month";
        var form = new InquiryFormModel();

        if (!string.IsNullOrWhiteSpace(specs) || !string.IsNullOrWhiteSpace(price) || !string.IsNullOrWhiteSpace(service))
        {
            var symbol = resolvedCurrency == "USD" ? "$" : "₹";
            var lines = new List<string>
            {
                !string.IsNullOrWhiteSpace(service) ? $"Service: {service}" : "Service: KVM VPS Hosting"
            };
            if (!string.IsNullOrWhiteSpace(specs))
            {
                lines.Add($"Selected Configuration: {specs}");
            }
            if (!string.IsNullOrWhiteSpace(price))
            {
                var displayPrice = price;
                if (decimal.TryParse(price, System.Globalization.NumberStyles.Number, System.Globalization.CultureInfo.InvariantCulture, out var parsedPrice))
                {
                    var culture = resolvedCurrency == "USD"
                        ? new System.Globalization.CultureInfo("en-US")
                        : new System.Globalization.CultureInfo("en-IN");
                    displayPrice = parsedPrice % 1 == 0
                        ? parsedPrice.ToString("N0", culture)
                        : parsedPrice.ToString("#,##0.##", culture);
                }
                lines.Add($"Estimated Rate: {symbol}{displayPrice}/{periodLabel} ({resolvedCurrency})");
            }
            lines.Add(string.Empty);
            lines.Add("Please share provisioning availability and next steps.");
            form.Message = string.Join("\n", lines);
        }

        return View(new ContactViewModel
        {
            ServiceParam = service,
            SpecsParam = specs,
            PriceParam = price,
            CurrencyParam = resolvedCurrency,
            Form = form
        });
    }

    [HttpPost("/Contact")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitContact(InquiryFormModel form, string? specsParam)
    {
        if (!ModelState.IsValid)
        {
            ViewData["Title"] = "Contact & 24×7 Support - SuperVPSServers.com";
            ViewData["ActiveNav"] = "contact";
            ViewData["ScrollTo"] = "#contact-form";
            return View("Contact", new ContactViewModel
            {
                SpecsParam = specsParam,
                Form = form
            });
        }

        TempData["ContactSuccessName"] = form.Name;
        TempData["ContactSuccessEmail"] = form.Email;
        return Redirect("/Contact#contact-form");
    }

    [HttpGet("/Privacy")]
    public IActionResult Privacy()
    {
        ViewData["Title"] = "Privacy Policy - SuperVPSServers.com";
        ViewData["ActiveNav"] = "";
        return View();
    }

    [HttpGet("/Terms")]
    public IActionResult Terms()
    {
        ViewData["Title"] = "Terms & Conditions - SuperVPSServers.com";
        ViewData["ActiveNav"] = "";
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
