import { CaseStudyLayout, CaseStudySection } from '../../CaseStudy/CaseStudyLayout';
import { Lightbox } from '../../Lightbox/Lightbox';
import { useLightbox } from '../../../hooks/useLightbox';
import { useLazyImages } from '../../../hooks/useLazyImages';
import { getSubpage } from '../../../data/projects';

const project = getSubpage('ubh', 'presentation');

export const UBHPresentation = () => {
    const images = useLazyImages({
        poster: () => import('../../../assets/ubh-china/research-poster.png'),
        presenting: () => import('../../../assets/ubh-china/presenting-in-china.jpg'),
    });
    const lightbox = useLightbox();

    return (
        <CaseStudyLayout project={project} backTo="/projects/ubh" backLabel="Back to UBH">
            <CaseStudySection title="The Poster">
                <p>
                    &ldquo;Eliminating Driveline Risk: A Wireless Communication Framework&rdquo; summarises my TET
                    work within UBH: sending monitoring data out of an implanted device wirelessly, so a driveline
                    through the skin (a common source of infection) is no longer needed.
                </p>
                {images.poster && (
                    <img
                        src={images.poster}
                        alt="Research poster: Eliminating Driveline Risk, a Wireless Communication Framework"
                        className="case-study-image"
                        loading="lazy"
                        onClick={() => lightbox.open(images.poster)}
                    />
                )}
            </CaseStudySection>

            <CaseStudySection title="Presenting in China">
                <p>I presented the poster at ISMCS 2026 in China.</p>
                {images.presenting && (
                    <img
                        src={images.presenting}
                        alt="Presenting the poster to conference attendees in China"
                        className="case-study-image"
                        loading="lazy"
                        onClick={() => lightbox.open(images.presenting)}
                    />
                )}
            </CaseStudySection>

            <Lightbox image={lightbox.image} onClose={lightbox.close} />
        </CaseStudyLayout>
    );
};

export default UBHPresentation;
