SUPPORTED_LOCALES = ("zh-CN", "en-US")


class ContentService:
    def __init__(self, repository):
        self.repository = repository

    def normalize_locale(self, locale):
        return locale if locale in SUPPORTED_LOCALES else "zh-CN"

    def get_profile(self, locale):
        return self.repository.load(f"profile.{self.normalize_locale(locale)}.json")

    def get_projects(self, locale, category=None, featured=None):
        projects = self.repository.load("projects.json")[self.normalize_locale(locale)]
        if category:
            projects = [project for project in projects if project["category"] == category]
        if featured is not None:
            is_featured = featured.lower() in {"1", "true", "yes"}
            projects = [project for project in projects if project["featured"] is is_featured]
        return projects

    def get_project(self, project_id, locale):
        projects = self.get_projects(locale)
        return next((project for project in projects if project["id"] == project_id), None)
