using System.ComponentModel.DataAnnotations;

namespace SuperVPSServers.Models;

public class VpsSpecs
{
    public string Cpu { get; set; } = string.Empty;
    public string Ram { get; set; } = string.Empty;
    public string Storage { get; set; } = string.Empty;
    public string Bandwidth { get; set; } = string.Empty;
    public string Ips { get; set; } = string.Empty;
}

public class VpsPlan
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Tagline { get; set; } = string.Empty;
    public bool Featured { get; set; }
    public decimal OriginalMonthlyInr { get; set; }
    public decimal MonthlyInr { get; set; }
    public decimal YearlyMonthlyInr { get; set; }
    public decimal AnnualInr => MonthlyInr * 10;
    public decimal OriginalMonthlyUsd { get; set; }
    public decimal MonthlyUsd { get; set; }
    public decimal YearlyMonthlyUsd { get; set; }
    public decimal AnnualUsd => MonthlyUsd * 10;
    public VpsSpecs Specs { get; set; } = new();
    public List<string> Checklist { get; set; } = new();
}

public class CalculatorPlan
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Cpu { get; set; } = string.Empty;
    public string Ram { get; set; } = string.Empty;
    public string Storage { get; set; } = string.Empty;
    public string Bandwidth { get; set; } = string.Empty;
    public string Ips { get; set; } = string.Empty;
    public decimal MonthlyInr { get; set; }
    public decimal YearlyMonthlyInr { get; set; }
    public decimal AnnualInr => MonthlyInr * 10;
    public decimal MonthlyUsd { get; set; }
    public decimal YearlyMonthlyUsd { get; set; }
    public decimal AnnualUsd => MonthlyUsd * 10;
}

public class FeatureItem
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
}

public class GlanceSpec
{
    public string Label { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
}

public class ComparisonRow
{
    public string Feature { get; set; } = string.Empty;
    public string Vps { get; set; } = string.Empty;
    public string Dedicated { get; set; } = string.Empty;
    public string Cloud { get; set; } = string.Empty;
}

public class FaqItem
{
    public string Id { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Question { get; set; } = string.Empty;
    public string Answer { get; set; } = string.Empty;
}

public class FaqSectionViewModel
{
    public string Eyebrow { get; set; } = "GOT QUESTIONS?";
    public string Title { get; set; } = "KVM VPS Server Questions";
    public string Subtitle { get; set; } = "Answers on instant KVM provisioning, HTML5 VNC console access, snapshots, and 99.99% uptime SLA.";
    public List<FaqItem> Items { get; set; } = new();
    public string IdPrefix { get; set; } = "faq";
}

public class CtaBannerViewModel
{
    public string Title { get; set; } = "Ready for Blazing-Fast NVMe KVM VPS Power?";
    public string Subtitle { get; set; } = "Launch your isolated KVM VPS in 60 seconds or talk with our engineers for a tailored multi-node cluster.";
    public string CtaHref { get; set; } = "#get-started";
}

public class ClientItem
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Group { get; set; } = string.Empty;
    public string? ImagePath { get; set; }
    public string? ImageAlt { get; set; }
    public bool DarkCard { get; set; }
}

public class MigrationRunbook
{
    public string Badge { get; set; } = string.Empty;
    public bool DarkBadge { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}

public class MigrationStep
{
    public int Num { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}

public class HomeViewModel
{
    public List<VpsPlan> VpsPlans { get; set; } = new();
    public List<CalculatorPlan> CalculatorPlans { get; set; } = new();
    public List<FeatureItem> KeyFeatures { get; set; } = new();
    public List<FeatureItem> SecurityReliability { get; set; } = new();
    public List<GlanceSpec> GlanceSpecs { get; set; } = new();
    public List<FeatureItem> WhatsIncluded { get; set; } = new();
    public List<FeatureItem> WhoIsItFor { get; set; } = new();
    public List<ComparisonRow> ComparisonRows { get; set; } = new();
    public List<FaqItem> Faqs { get; set; } = new();
    public List<ClientItem> InternationalClients { get; set; } = new();
    public List<ClientItem> IndianClients { get; set; } = new();
    public InquiryFormModel Inquiry { get; set; } = new();
}

public class ServerManagementViewModel
{
    public List<FeatureItem> CareCards { get; set; } = new();
    public List<FeatureItem> WhoCards { get; set; } = new();
    public List<FeatureItem> WhyCards { get; set; } = new();
    public List<FaqItem> Faqs { get; set; } = new();
    public ManagementFormModel Form { get; set; } = new();
}

public class ServerMigrationViewModel
{
    public List<FeatureItem> FearCards { get; set; } = new();
    public List<FeatureItem> SupportedWorkloads { get; set; } = new();
    public List<MigrationRunbook> Runbooks { get; set; } = new();
    public List<MigrationStep> Steps { get; set; } = new();
    public List<FaqItem> Faqs { get; set; } = new();
    public MigrationFormModel Form { get; set; } = new();
}

public class ContactViewModel
{
    public string? ServiceParam { get; set; }
    public string? SpecsParam { get; set; }
    public string? PriceParam { get; set; }
    public string CurrencyParam { get; set; } = "INR";
    public InquiryFormModel Form { get; set; } = new();
}

public class InquiryFormModel
{
    [Required(ErrorMessage = "Full name is required.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Phone number is required.")]
    public string Phone { get; set; } = string.Empty;

    public string? Company { get; set; }
    public string? Message { get; set; }
    public bool Consent { get; set; } = false;
}

public class ManagementFormModel
{
    [Required(ErrorMessage = "Full name is required.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Phone number is required.")]
    public string Phone { get; set; } = string.Empty;

    public string Provider { get; set; } = "SuperVPSServers.com";
    public string SupportLevel { get; set; } = "Business";
    public string? Notes { get; set; }
    public bool Consent { get; set; } = false;
}

public class MigrationFormModel
{
    [Required(ErrorMessage = "Full name is required.")]
    public string FullName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Phone number is required.")]
    public string Phone { get; set; } = string.Empty;

    public string? Company { get; set; }
    public string? CurrentHost { get; set; }
    public string ServerType { get; set; } = "Shared hosting";
    public string Platform { get; set; } = "cPanel / WHM";
    public int? WebsiteCount { get; set; }
    public string? DataSizeGb { get; set; }
    public string NeedEmail { get; set; } = "Yes";
    public string? SwitchDate { get; set; }
    public string? Details { get; set; }

    [Range(typeof(bool), "true", "true", ErrorMessage = "Please confirm contact consent.")]
    public bool Consent { get; set; } = false;
}

public class ErrorViewModel
{
    public string? RequestId { get; set; }
    public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
}
