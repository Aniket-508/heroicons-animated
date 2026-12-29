using System.Globalization;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Rendering;

namespace HeroiconsAnimated.Blazor;

/// <summary>An animated Heroicon as inline SVG.</summary>
public sealed class Heroicon : ComponentBase
{
    /// <summary>The icon, such as <c>Heroicons.Beaker</c>.</summary>
    [Parameter, EditorRequired]
    public HeroiconData Icon { get; set; } = default!;

    /// <summary>Width and height: a number of pixels or a CSS length.</summary>
    [Parameter]
    public string Size { get; set; } = "24";

    /// <summary>The colour of the lines.</summary>
    [Parameter]
    public string Color { get; set; } = "currentColor";

    /// <summary>The width of the lines, of the 24 units the icon is wide.</summary>
    [Parameter]
    public double StrokeWidth { get; set; } = 1.5;

    /// <summary>What plays the motion.</summary>
    [Parameter]
    public HeroiconTrigger Trigger { get; set; } = HeroiconTrigger.Hover;

    /// <summary>What the icon shows. An icon without states stays idle.</summary>
    [Parameter]
    public HeroiconState State { get; set; } = HeroiconState.Idle;

    /// <summary>What screen readers say. Without it they skip the icon.</summary>
    [Parameter]
    public string? Label { get; set; }

    /// <summary>Classes to add to the <c>svg</c>.</summary>
    [Parameter]
    public string? Class { get; set; }

    /// <summary>Other attributes of the <c>svg</c>.</summary>
    [Parameter(CaptureUnmatchedValues = true)]
    public IReadOnlyDictionary<string, object>? Attributes { get; set; }

    /// <inheritdoc />
    protected override void BuildRenderTree(RenderTreeBuilder builder)
    {
        var drawing = State switch
        {
            HeroiconState.Waiting => Icon.States?.Waiting,
            HeroiconState.Working => Icon.States?.Working,
            HeroiconState.Failed => Icon.States?.Failed,
            HeroiconState.Done => Icon.States?.Done,
            _ => null,
        };
        var name = $"heroicon heroicon-{Icon.Name}";

        builder.OpenElement(0, "svg");
        builder.AddAttribute(1, "xmlns", "http://www.w3.org/2000/svg");
        builder.AddAttribute(2, "width", Size);
        builder.AddAttribute(3, "height", Size);
        builder.AddAttribute(4, "viewBox", "0 0 24 24");
        builder.AddAttribute(5, "fill", "none");
        builder.AddAttribute(6, "stroke", Color);
        builder.AddAttribute(7, "stroke-width", StrokeWidth.ToString(CultureInfo.InvariantCulture));
        builder.AddAttribute(8, "stroke-linecap", "round");
        builder.AddAttribute(9, "stroke-linejoin", "round");
        builder.AddAttribute(10, "class", string.IsNullOrEmpty(Class) ? name : $"{name} {Class}");
        builder.AddAttribute(11, "data-trigger", Trigger switch
        {
            HeroiconTrigger.Mount => "mount",
            HeroiconTrigger.None => "none",
            _ => null,
        });
        builder.AddAttribute(12, "data-state", drawing is null ? null : State.ToString().ToLowerInvariant());
        builder.AddAttribute(13, "role", Label is null ? null : "img");
        builder.AddAttribute(14, "aria-label", Label);
        builder.AddAttribute(15, "aria-hidden", Label is null ? "true" : null);
        builder.AddMultipleAttributes(16, Attributes);
        builder.AddMarkupContent(17, drawing ?? Icon.Body);
        builder.CloseElement();
    }
}
