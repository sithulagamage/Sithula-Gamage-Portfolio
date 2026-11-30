import { Link } from 'react-router-dom';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { CaseStudyLayout, CaseStudySection } from '../../CaseStudy/CaseStudyLayout';
import { getProjectBySlug } from '../../../data/projects';
import './UBH.css';

const project = getProjectBySlug('ubh');

// Hub page: lists the sub-pages defined in data/projects.js, so adding a new
// UBH page only needs a data entry plus a component registered in ProjectDetail.
export const UBH = () => {
    return (
        <CaseStudyLayout project={project}>
            <CaseStudySection title="About">
                <p>
                    UNSW Bionic Heart (UBH) is a student research team developing a Total Artificial Heart. I joined
                    the electrical team in March 2026, where my area is Transcutaneous Energy Transfer (TET):
                    delivering power and data across the skin wirelessly, so there is no driveline passing through it.
                </p>
            </CaseStudySection>

            <CaseStudySection title="Explore">
                <div className="ubh-subpage-grid">
                    {project.subpages.map((sub) => (
                        <Link key={sub.slug} to={`/projects/${project.slug}/${sub.slug}`} className="card ubh-subpage-card">
                            <div className="ubh-subpage-heading">
                                <h3 className="ubh-subpage-title">{sub.title}</h3>
                                <ArrowOutwardIcon fontSize="small" />
                            </div>
                            <p className="ubh-subpage-description">{sub.oneLiner}</p>
                            <div className="tag-row">
                                {sub.areas.map((area) => (
                                    <span key={area} className="tag tag-accent">{area}</span>
                                ))}
                                {sub.tech.map((tech) => (
                                    <span key={tech} className="tag tag-outline">{tech}</span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </CaseStudySection>
        </CaseStudyLayout>
    );
};

export default UBH;
