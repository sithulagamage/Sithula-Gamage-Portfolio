import { Navigate, useParams } from 'react-router-dom';
import Micromouse from '../../Components/WorkBlocks/Micromouse/Micromouse';
import MorphingAircraftWing from '../../Components/WorkBlocks/MorphingAircraftWing/MorphingAircraftWing';
import PersonalWebsite from '../../Components/WorkBlocks/PersonalWebsite/PersonalWebsite';
import Tinkering from '../../Components/WorkBlocks/Tinkering/Tinkering';
import ProjectBeacon from '../../Components/WorkBlocks/ProjectBeacon/ProjectBeacon';
import UBH from '../../Components/WorkBlocks/UBH/UBH';
import UBHPresentation from '../../Components/WorkBlocks/UBH/UBHPresentation';
import TranscutaneousDataTransfer from '../../Components/WorkBlocks/TranscutaneousDataTransfer/TranscutaneousDataTransfer';
import { getProjectBySlug } from '../../data/projects';

const CASE_STUDIES = {
    micromouse: Micromouse,
    'morphing-aircraft-wing': MorphingAircraftWing,
    'personal-website': PersonalWebsite,
    tinkering: Tinkering,
    'project-beacon': ProjectBeacon,
    ubh: UBH,
};

// Child pages, keyed by parent slug then sub slug.
const SUBPAGES = {
    ubh: {
        tet: TranscutaneousDataTransfer,
        presentation: UBHPresentation,
    },
};

export const ProjectDetail = () => {
    const { slug, sub } = useParams();
    const project = getProjectBySlug(slug);
    const CaseStudy = project && !project.comingSoon && (sub ? SUBPAGES[slug]?.[sub] : CASE_STUDIES[slug]);

    if (!project || !CaseStudy) {
        return <Navigate to="/#projects" replace />;
    }

    return <CaseStudy />;
};

export default ProjectDetail;
