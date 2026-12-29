using System.Xml.Linq;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Xunit;

namespace HeroiconsAnimated.Blazor.Tests;

public class HeroiconTests
{
    private static async Task<string> Render(Dictionary<string, object?> parameters)
    {
        await using var services = new ServiceCollection().AddLogging().BuildServiceProvider();
        await using var renderer = new HtmlRenderer(services, services.GetRequiredService<ILoggerFactory>());
        return await renderer.Dispatcher.InvokeAsync(async () =>
            (await renderer.RenderComponentAsync<Heroicon>(ParameterView.FromDictionary(parameters))).ToHtmlString());
    }

    private static async Task<XElement> Svg(Dictionary<string, object?> parameters) =>
        XElement.Parse(await Render(parameters));

    [Fact]
    public async Task RendersDefaults()
    {
        var svg = await Svg(new() { ["Icon"] = Heroicons.Beaker });
        Assert.Equal("heroicon heroicon-beaker", svg.Attribute("class")?.Value);
        Assert.Equal("24", svg.Attribute("width")?.Value);
        Assert.Equal("currentColor", svg.Attribute("stroke")?.Value);
        Assert.Equal("true", svg.Attribute("aria-hidden")?.Value);
        Assert.Null(svg.Attribute("data-trigger"));
    }

    [Fact]
    public async Task TakesOptionsAndOtherAttributes()
    {
        var svg = await Svg(new()
        {
            ["Icon"] = Heroicons.Beaker,
            ["Size"] = "2rem",
            ["Color"] = "red",
            ["StrokeWidth"] = 2.5,
            ["Trigger"] = HeroiconTrigger.Mount,
            ["Label"] = "A & \"B\"",
            ["Class"] = "big",
            ["id"] = "lab",
        });
        Assert.Equal("heroicon heroicon-beaker big", svg.Attribute("class")?.Value);
        Assert.Equal("2rem", svg.Attribute("height")?.Value);
        Assert.Equal("red", svg.Attribute("stroke")?.Value);
        Assert.Equal("2.5", svg.Attribute("stroke-width")?.Value);
        Assert.Equal("mount", svg.Attribute("data-trigger")?.Value);
        Assert.Equal("A & \"B\"", svg.Attribute("aria-label")?.Value);
        Assert.Equal("img", svg.Attribute("role")?.Value);
        Assert.Null(svg.Attribute("aria-hidden"));
        Assert.Equal("lab", svg.Attribute("id")?.Value);
    }

    [Fact]
    public async Task DrawsAStateOnlyIfTheIconHasIt()
    {
        var working = await Render(new() { ["Icon"] = Heroicons.Wrench, ["State"] = HeroiconState.Working });
        Assert.Contains("ha-wrench-working", working);
        Assert.Contains("data-state=\"working\"", working);

        var without = Heroicons.Names.Select(Heroicons.ByName).First(icon => icon.States is null);
        Assert.DoesNotContain("data-state", await Render(new() { ["Icon"] = without, ["State"] = HeroiconState.Working }));
    }

    [Fact]
    public async Task EveryIconIsWellFormed()
    {
        Assert.NotEmpty(Heroicons.Names);
        foreach (var name in Heroicons.Names)
        {
            foreach (var state in Enum.GetValues<HeroiconState>())
            {
                await Svg(new() { ["Icon"] = Heroicons.ByName(name), ["State"] = state });
            }
        }
    }

    [Fact]
    public void RejectsUnknownNames() =>
        Assert.Contains("\"nope\"", Assert.Throws<ArgumentException>(() => Heroicons.ByName("nope")).Message);
}
