using MoraesLab.Api.Models;

namespace MoraesLab.Api.Data;

public static class ProjectData
{
    public static readonly Project[] All = [
        new Project("pacman", "Pac-Man", "A faithful recreation of the classic Pac-Man game developed entirely from scratch.", ProjectStatus.InProgress, ["React", "TypeScript"]),
        new Project("counter", "Counter", "A calculator application originally designed to simplify and automate calculations commonly used during undergraduate physics studies.", ProjectStatus.InProgress, ["React", "TypeScript"]),
        new Project("fiscaly", "Fiscaly", "A conceptual project focused on automating tax calculations, fiscal validation and regulatory analysis for businesses.", ProjectStatus.Concept, ["C#", "ASP.NET"])
    ];
}
