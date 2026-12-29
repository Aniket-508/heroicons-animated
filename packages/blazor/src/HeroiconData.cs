namespace HeroiconsAnimated.Blazor;

/// <summary>What the thing an icon stands for is doing.</summary>
public enum HeroiconState
{
    /// <summary>The icon itself.</summary>
    Idle,

    /// <summary>Not started yet.</summary>
    Waiting,

    /// <summary>In progress.</summary>
    Working,

    /// <summary>Ended with an error.</summary>
    Failed,

    /// <summary>Ended well.</summary>
    Done,
}

/// <summary>What plays an icon's motion.</summary>
public enum HeroiconTrigger
{
    /// <summary>The pointer over the icon, or over or focus on a <c>data-heroicon-trigger</c> around it.</summary>
    Hover,

    /// <summary>Its appearance, once.</summary>
    Mount,

    /// <summary>Nothing.</summary>
    None,
}

/// <summary>An icon's drawing in each state but idle, as SVG markup.</summary>
public sealed record HeroiconStates(string Waiting, string Working, string Failed, string Done);

/// <summary>An icon: its name, its drawing as SVG markup, and its states if it has them.</summary>
public sealed record HeroiconData(string Name, string Body, HeroiconStates? States = null);
