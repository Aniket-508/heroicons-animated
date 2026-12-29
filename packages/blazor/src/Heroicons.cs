namespace HeroiconsAnimated.Blazor;

/// <summary>
/// Every icon. An app trimmed on publish keeps only the ones it names;
/// <see cref="ByName"/> keeps all of them.
/// </summary>
public static partial class Heroicons
{
    /// <summary>The names of all the icons, in kebab case.</summary>
    public static IReadOnlyList<string> Names => AllNames;

    /// <summary>The icon with a kebab-case name, such as <c>arrow-path</c>.</summary>
    /// <exception cref="ArgumentException">There is no such icon.</exception>
    public static HeroiconData ByName(string name) =>
        Find(name) ?? throw new ArgumentException($"There is no Heroicon named \"{name}\".", nameof(name));
}
