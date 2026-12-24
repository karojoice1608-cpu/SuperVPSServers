using System.Globalization;
using Microsoft.AspNetCore.Html;

namespace SuperVPSServers.Services;

public static class MoneyHelper
{
    private static readonly CultureInfo InrCulture = new("en-IN");

    public static IHtmlContent Inr(decimal amount)
    {
        var rounded = Math.Round(amount, 2);
        var formatted = rounded % 1 == 0
            ? rounded.ToString("N0", InrCulture)
            : rounded.ToString("N2", InrCulture);
        return new HtmlString($"""<span class="sls-currency-sym">&#8377;</span>{formatted}""");
    }
}
