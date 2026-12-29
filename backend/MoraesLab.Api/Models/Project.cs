namespace MoraesLab.Api.Models;

public record Project(string Slug, string Title, string Description, ProjectStatus Status, string[] Tags);
