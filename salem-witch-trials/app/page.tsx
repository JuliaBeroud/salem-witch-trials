export default function Home() {
    return (
        <main>
            <section>
                <h2>Welcome!</h2>

                <p className="welcome-text">
                    Welcome to the Salem Witch Trials Archive! This website contains texts,
                    videos, vocabulary, and student presentations related to the Salem Witch
                    Trials. It also serves as a resource for Professor Bidmead&apos;s Religion
                    330 class. The goal of this website is to educate and inform users about
                    the events of the Salem Witch Trials while highlighting the real stories
                    and experiences of those involved.
                </p>
            </section>

            <section>
                <h2>Textbook</h2>

                <article>
                    <h3>
                        The Devil in the Shape of a Woman: Witchcraft in Colonial New England
                    </h3>

                    <a
                        href="https://www.amazon.com/Devil-Shape-Woman-Witchcraft-Colonial-ebook/dp/B00BP3XNEQ?crid=35B4RJJ574BGI&dib=eyJ2IjoiMSJ9.sDSMmEs780e7vDt974X3o9xFWOywRvKHw7BeX5lYuenGjHj071QN20LucGBJIEps.7y7xyztUlVJkDli1wYV-5yqnea5kuzU-5NMkdT99iVU&dib_tag=se&keywords=The+Devil+in+the+Shape+of+a+Woman%3A+Witchcraft+in+Colonial+America.&nsdOptOutParam=true&qid=1786829908&s=books&sprefix=the+devil+in+the+shape+of+a+woman+witchcraft+in+colonial+america.+%2Cstripbooks%2C236&sr=1-1"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Buy Textbook
                    </a>
                </article>
            </section>

            <section>
                <h2>Images</h2>

                <div className="image-grid">
                    <img
                        src="/images/examination.png"
                        alt="What an examination might have looked like"
                    />

                    <img
                        src="/images/tituba.png"
                        alt="Tituba"
                    />

                    <img
                        src="/images/accusations.png"
                        alt="Women accusing others of witchcraft"
                    />

                    <img
                        src="/images/anger_incourt.png"
                        alt="Woman angry at prosecutors"
                    />

                    <img
                        src="/images/memorial.png"
                        alt="Memorial in Salem for the innocent victims of the Salem Witch Trials"
                    />

                    <img
                        src="/images/witchs_familiar.png"
                        alt="Depiction of a witch's familiar"
                    />
                </div>
            </section>
        </main>
    );
}