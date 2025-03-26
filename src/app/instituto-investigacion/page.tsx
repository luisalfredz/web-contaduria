import Banner from "@/components/Banner"
import EventsSection from "@/components/sections/EventsSection"
import GacetaSection from "@/components/sections/GazetteSection"
import PublicationsSection from "@/components/sections/PublicationsSection"

const InstitutoInvestigacion = () => {
    return (
        <>
            <Banner title="Instituto de Investigación" />

            <PublicationsSection id="publicacion-investigaciones" type="instituto-investigación" />

            <GacetaSection id="gaceta-investigaciones" type="instituto-investigación" />

            <EventsSection id="eventos-investigaciones" type="instituto-investigación" />
        </>
    )
}

export default InstitutoInvestigacion

