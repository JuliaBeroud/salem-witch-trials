import type { Metadata } from "next";
import CopyCitationButton from "@/components/CopyCitationButton";

export const metadata: Metadata = {
    title: "Texts | The Salem Witch Trials Archive",
};

type Resource = {
    title: string;
    href: string;
    citation: string;
    fullCitation: string;
    buttonText?: string;
};

const resources: Resource[] = [
    {
        title: "Origins of the Witch Trials",
        href: "https://www.history.com/articles/salem-witch-trials",
        citation:
            "HISTORY.com Editors. (2026, October 27). Salem witch trials. History.",
        fullCitation:
            "HISTORY.com Editors. (2026, October 27). Salem witch trials. History. https://www.history.com/articles/salem-witch-trials",
    },
    {
        title: "The Witch Museum",
        href: "https://salemwitchmuseum.com/",
        citation:
            "Salem Witch Museum. (n.d.). The Salem Witch Museum.",
        fullCitation:
            "Salem Witch Museum. (n.d.). The Salem Witch Museum. https://salemwitchmuseum.com/",
    },
    {
        title: "Student Resources",
        href: "https://salemwitchmuseum.com/student-resources/",
        citation:
            "Salem Witch Museum. (n.d.). Student resources.",
        fullCitation:
            "Salem Witch Museum. (n.d.). Student resources. https://salemwitchmuseum.com/student-resources/",
    },
    {
        title: "Witch Trials Documents Archive",
        href: "https://salem.lib.virginia.edu/home.html",
        citation:
            "Ray, B. C. (n.d.). Salem witch trials: Documentary archive and transcription project. University of Virginia.",
        fullCitation:
            "Ray, B. C. (n.d.). Salem witch trials: Documentary archive and transcription project. University of Virginia. https://salem.lib.virginia.edu/home.html",
    },
    {
        title: "Wikipedia Overview",
        href: "https://en.wikipedia.org/wiki/Salem_witch_trials",
        citation:
            "Wikipedia contributors. (2026, November 27). Salem witch trials. In Wikipedia, The Free Encyclopedia.",
        fullCitation:
            "Wikipedia contributors. (2026, November 27). Salem witch trials. In Wikipedia, The Free Encyclopedia. https://en.wikipedia.org/w/index.php?title=Salem_witch_trials&oldid=1388236046",
    },
    {
        title: "Historical Maps",
        href: "https://salem.lib.virginia.edu/maps.html",
        citation:
            "Ray, B. C. (n.d.). Maps of Salem. University of Virginia.",
        fullCitation:
            "Ray, B. C. (n.d.). Maps of Salem. University of Virginia. https://salem.lib.virginia.edu/maps.html",
    },
    {
        title: "Salem Witch Trials: Original Court Records",
        href: "https://www.mass.gov/news/salem-witch-trials-original-court-records",
        citation:
            "Berkshire Law Library. (2014, October 30). Salem witch trials: Original court records. Massachusetts Law Updates.",
        fullCitation:
            "Berkshire Law Library. (2014, October 30). Salem witch trials: Original court records. Massachusetts Law Updates. https://www.mass.gov/news/salem-witch-trials-original-court-records",
    },
    {
        title: "Salem Witch Documents",
        href: "https://pem.quartexcollections.com/collections/salem-witch-trials-collection",
        citation:
            "Peabody Essex Museum. (n.d.). Salem witch trials collection. Phillips Library Digital Collections.",
        fullCitation:
            "Peabody Essex Museum. (n.d.). Salem witch trials collection. Phillips Library Digital Collections. https://pem.quartexcollections.com/collections/salem-witch-trials-collection",
    },
    {
        title: "The Devil Went Down to Salem",
        href: "https://digitalarchives.sec.state.ma.us/salem-witch-trials/",
        citation:
            "Massachusetts Archives. (n.d.). The Devil went down to Salem: The Salem Witch Trials Papers. Massachusetts Archives Digital Repository.",
        fullCitation:
            "Massachusetts Archives. (n.d.). The Devil went down to Salem: The Salem Witch Trials Papers. Massachusetts Archives Digital Repository. https://digitalarchives.sec.state.ma.us/salem-witch-trials/",
    },
    {
        title: "Puritan Religion",
        href: "https://www.history.com/articles/puritanism",
        citation:
            "HISTORY.com Editors. (2025, February 27). The Puritans. History.",
        fullCitation:
            "HISTORY.com Editors. (2025, February 27). The Puritans. History. https://www.history.com/articles/puritanism",
    },
    {
        title: "List of Victims",
        href: "https://en.wikipedia.org/wiki/List_of_people_of_the_Salem_witch_trials",
        citation:
            "Wikipedia contributors. (2026, December 9). List of people of the Salem witch trials. In Wikipedia, The Free Encyclopedia.",
        fullCitation:
            "Wikipedia contributors. (2026, December 9). List of people of the Salem witch trials. In Wikipedia, The Free Encyclopedia. https://en.wikipedia.org/w/index.php?title=List_of_people_of_the_Salem_witch_trials&oldid=1390504041",
    },
    {
        title: "People Accused of Witchcraft",
        href: "http://www.17thc.us/primarysources/accused.php?id=66&pg=3",
        citation:
            "Burns, M. (n.d.). A guide to the on-line primary sources of the Salem witch trials. 17th Century Colonial New England.",
        fullCitation:
            "Burns, M. (n.d.). A guide to the on-line primary sources of the Salem witch trials. 17th Century Colonial New England. http://www.17thc.us/primarysources/accused.php?id=66&pg=3",
    },
    {
        title: "Research Guide",
        href: "https://congregationallibrary.org/salem-witch-trials-research-guide",
        citation:
            "Peone, T. (2024). Salem witch trials research guide. Congregational Library & Archives.",
        fullCitation:
            "Peone, T. (2024). Salem witch trials research guide. Congregational Library & Archives. https://congregationallibrary.org/salem-witch-trials-research-guide",
    },
    {
        title: "A Brief History of the Salem Witch Trials",
        href: "https://www.smithsonianmag.com/history/a-brief-history-of-the-salem-witch-trials-175162489/",
        citation:
            "Blumberg, J. (2022, October 24). A brief history of the Salem witch trials. Smithsonian Magazine.",
        fullCitation:
            "Blumberg, J. (2022, October 24). A brief history of the Salem witch trials. Smithsonian Magazine. https://www.smithsonianmag.com/history/a-brief-history-of-the-salem-witch-trials-175162489/",
    },
];

const bibliographies: Resource[] = [
    {
        title: "The Salem Witch Trials: A Legal Bibliography",
        href: "https://www.lib.uchicago.edu/about/news/the-salem-witch-trials-a-legal-bibliography-for-halloween/",
        citation:
            "Louis-Jacques, L. (2012, October 29). The Salem witch trials: A legal bibliography. The University of Chicago Library.",
        fullCitation:
            "Louis-Jacques, L. (2012, October 29). The Salem witch trials: A legal bibliography. The University of Chicago Library. https://www.lib.uchicago.edu/about/news/the-salem-witch-trials-a-legal-bibliography-for-halloween/",
        buttonText: "View Bibliography",
    },
    {
        title: "Cultural Depictions of the Salem Witch Trials",
        href: "https://en.wikipedia.org/wiki/Cultural_depictions_of_the_Salem_witch_trials",
        citation:
            "Wikipedia contributors. (2026, November 26). Cultural depictions of the Salem witch trials. In Wikipedia, The Free Encyclopedia.",
        fullCitation:
            "Wikipedia contributors. (2026, November 26). Cultural depictions of the Salem witch trials. In Wikipedia, The Free Encyclopedia. https://en.wikipedia.org/w/index.php?title=Cultural_depictions_of_the_Salem_witch_trials&oldid=1387991211",
        buttonText: "View Bibliography",
    },
];

function ResourceCard({ resource }: { resource: Resource }) {
    return (
        <article>
            <h3>{resource.title}</h3>

            <a
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
            >
                {resource.buttonText ?? "View Resource"}
            </a>

            <p className="citation">
                {resource.citation}
            </p>

            <CopyCitationButton
                citation={resource.fullCitation}
            />
        </article>
    );
}

export default function TextsPage() {
    return (
        <main>
            <h2>Educational Resources</h2>

            <p className="citation-note">
                Citations are formatted in APA 7th edition.
                Publication and update dates reflect the
                information available when this site was
                compiled and may change if the original
                sources are updated.
            </p>

            <div className="resource-grid">
                {resources.map((resource) => (
                    <ResourceCard
                        key={resource.href}
                        resource={resource}
                    />
                ))}
            </div>

            <h2>Bibliographies</h2>

            <div className="resource-grid">
                {bibliographies.map((resource) => (
                    <ResourceCard
                        key={resource.href}
                        resource={resource}
                    />
                ))}
            </div>
        </main>
    );
}