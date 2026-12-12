import type { Metadata } from "next";
import SpeakButton from "@/components/SpeakButton";

export const metadata: Metadata = {
    title: "Vocabulary | The Salem Witch Trials Archive",
};

type VocabularyTerm = {
    term: string;
    definition: string;
    pronunciation?: string;
};

const vocabularyTerms: VocabularyTerm[] = [
    {
        term: "Accused",
        definition:
            "A person formally charged with committing witchcraft.",
    },
    {
        term: "Afflicted",
        definition:
            "Individuals—mostly young girls—who displayed fits, convulsions, or pain and claimed to be tormented by witches.",
    },
    {
        term: "Antinomianism",
        definition:
            "The theological or philosophical belief that people—specifically Christians under the gospel of grace—are not bound by moral laws, commandments, or socially established norms.",
    },
    {
        term: "Calvinism",
        definition:
            "The strict Protestant theological system of John Calvin that formed the backbone of Puritan faith.",
    },
    {
        term: "Confess/Confession",
        definition:
            "To admit guilt, which often saved a defendant from execution during the Salem trials.",
    },
    {
        term: "Congregation",
        definition:
            "The members belonging to a local church.",
    },
    {
        term: "Covenant",
        definition:
            "A binding spiritual or social contract between God and the community or individual.",
    },
    {
        term: "Covenanted",
        definition:
            "Bound by a religious agreement or church covenant within Puritan society.",
    },
    {
        term: "Devil’s Book",
        pronunciation: "Devils Book",
        definition:
            "A mythical ledger where the devil supposedly kept a record of the souls he owned.",
    },
    {
        term: "Devil’s Mark",
        pronunciation: "Devils Mark",
        definition:
            "An unusual blemish or scar on a person's body believed to be where the devil or a familiar fed on blood.",
    },
    {
        term: "Examination",
        definition:
            "A pretrial court hearing used to see if there was enough proof for a full trial.",
    },
    {
        term: "Excommunicate",
        definition:
            "To formally banish or cast someone out of the church.",
    },
    {
        term: "Familiar",
        definition:
            "A small animal (such as a cat or dog) thought to be a messenger for the devil.",
    },
    {
        term: "Goody (Goodwife)",
        pronunciation: "Goody",
        definition:
            'A common colonial title of respect used for married women, similar to "Mrs.".',
    },
    {
        term: "Heresy",
        definition:
            "Religious beliefs that rejected orthodox Puritan teachings.",
    },
    {
        term: "Hysteria",
        definition:
            "A state of intense, irrational fear and emotional panic that spreads through a community.",
    },
    {
        term: "Magistrate",
        definition:
            "A public official or judge who conducted preliminary examinations of the accused.",
    },
    {
        term: "Oyer and Terminer",
        definition:
            'The special legal court ("to hear and determine") formed in 1692 to prosecute the witchcraft cases.',
    },
    {
        term: "Pilgrims",
        definition:
            "Early Separatist colonists who sailed on the Mayflower in 1620 to establish Plymouth Colony.",
    },
    {
        term: "Predestination",
        definition:
            "The Calvinist doctrine that God predetermined who is saved or damned before birth.",
    },
    {
        term: "Providence",
        definition:
            "God's ongoing, active hand and guidance in daily events and human survival.",
    },
    {
        term: "Puritan",
        definition:
            "A member of a strict English Protestant group that built a religious community in Massachusetts Bay.",
    },
    {
        term: "Quaker",
        definition:
            "A member of the Religious Society of Friends, a Christian movement founded in 17th-century England by George Fox.",
    },
    {
        term: "Separatists",
        definition:
            "Puritans who completely broke away from the Church of England rather than trying to reform it from within.",
    },
    {
        term: "Spectral Evidence",
        definition:
            "Unverified court testimony claiming an accused person's spirit or ghost appeared to harm the victim.",
    },
    {
        term: "The Elect",
        definition:
            "The subset of humanity chosen by God for salvation.",
    },
    {
        term: "Witch’s teat (or witch's tit)",
        pronunciation: "Witchs teat",
        definition:
            "Historically refers to an extra nipple, mole, or skin growth that 16th- and 17th-century witch hunters believed was used to feed the Devil or animal familiars.",
    },
    {
        term: "Witchcraft",
        definition:
            "The belief that a person made a pact with Satan to use evil magic against neighbors.",
    },
];

export default function VocabularyPage() {
    return (
        <main>
            <h2>Vocabulary</h2>

            <dl>
                {vocabularyTerms.map((item) => (
                    <div key={item.term}>
                        <dt>
                            {item.term}

                            <SpeakButton
                                word={
                                    item.pronunciation ??
                                    item.term
                                }
                            />
                        </dt>

                        <dd>
                            {item.definition}
                        </dd>
                    </div>
                ))}
            </dl>
        </main>
    );
}