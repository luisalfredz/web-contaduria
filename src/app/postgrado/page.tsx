import Banner from "@/components/Banner"
import EventsSection from "@/components/sections/EventsSection"
import GacetaSection from "@/components/sections/GazetteSection"
import PublicationsSection from "@/components/sections/PublicationsSection"


const Postgrado = () => {
    return (
        <>
            <Banner title="Postgrado" />

            <PublicationsSection id="publicacion-postgrado" type="postgrado" />

            <GacetaSection id="gaceta-postgrado" type="postgrado" />

            <EventsSection id="eventos-postgrado" type="postgrado"/>
        </>
    )
}

export default Postgrado