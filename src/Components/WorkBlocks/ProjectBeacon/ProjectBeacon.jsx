import { CaseStudyLayout, CaseStudySection } from '../../CaseStudy/CaseStudyLayout';
import { Lightbox } from '../../Lightbox/Lightbox';
import { useLightbox } from '../../../hooks/useLightbox';
import { useLazyImages } from '../../../hooks/useLazyImages';
import { getProjectBySlug } from '../../../data/projects';

const project = getProjectBySlug('project-beacon');

const ALTS = {
    founders: 'Project Beacon presenters in front of the Alarm Bot workshop slide',
    classroom: 'Project Beacon team presenting the Alarm Bot workshop to a school class',
    studentsBuilding: 'Students wiring and assembling their robots using the instruction booklet',
    alarmBotParts: 'Alarm Bot kit parts laid out while an Alarm Bot is assembled',
    backpackPalTrio: 'Three Backpack Pal robots in different colours showing the time and timetable',
    backpackPalOnBag: 'A Backpack Pal clipped onto a backpack, showing the weekly timetable',
};

export const ProjectBeacon = () => {
    const images = useLazyImages({
        founders: () => import('../../../assets/project-beacon/founders.png'),
        classroom: () => import('../../../assets/project-beacon/workshop-classroom.jpeg'),
        studentsBuilding: () => import('../../../assets/project-beacon/students-building.jpeg'),
        alarmBotParts: () => import('../../../assets/project-beacon/alarm-bot-parts.jpg'),
        backpackPalTrio: () => import('../../../assets/project-beacon/backpack-pal-trio.jpeg'),
        backpackPalOnBag: () => import('../../../assets/project-beacon/backpack-pal-on-bag.jpeg'),
    });
    const lightbox = useLightbox();

    const renderImages = (keys, equalHeight = false) => (
        <div className={`case-study-image-grid${equalHeight ? ' case-study-image-grid--equal' : ''}`}>
            {keys.map(
                (key) =>
                    images[key] && (
                        <img
                            key={key}
                            src={images[key]}
                            alt={ALTS[key]}
                            className="case-study-image"
                            loading="lazy"
                            onClick={() => lightbox.open(images[key])}
                        />
                    ),
            )}
        </div>
    );

    return (
        <CaseStudyLayout project={project}>
            <CaseStudySection title="About">
                <p>
                    Project Beacon is a not-for-profit, student-led initiative in Sydney that runs hands-on robotics
                    workshops in high schools. Students build, program and test their own robot, then take it home.
                    I co-founded it in November 2025, and the aim is to bring free STEM workshops to low-SES and
                    all-girl schools.{' '}
                    <a className="case-study-inline-link" href="https://projectbeacon.org.au/" target="_blank" rel="noreferrer">
                        projectbeacon.org.au
                    </a>
                </p>
                {renderImages(['founders'])}
            </CaseStudySection>

            <CaseStudySection title="Alarm Bot">
                <p>
                    The Alarm Bot is a robot designed and 3D printed in-house by our team. While it includes all the
                    similar functions of a typical alarm clock - a screen and buzzer - it also features two motorised
                    wheels to drive across the room. Students in this workshop will learn about the 3D printing
                    manufacturing process, circuitry, electrical components and the Arduino coding language. The
                    workshop will conclude with a fun trivia session after which students can take their bots home.
                </p>
                <p>
                    <a className="case-study-inline-link" href="https://projectbeacon.org.au/workshops/alarm-bot" target="_blank" rel="noreferrer">
                        View the workshop
                    </a>
                </p>
                {renderImages(['alarmBotParts', 'studentsBuilding'], true)}
            </CaseStudySection>

            <CaseStudySection title="Backpack Pal">
                <p>
                    The Backpack Pal is a robot designed and 3D printed in-house by our team. It conveniently clips
                    onto the back of a student&rsquo;s backpack and displays their school timetable. The bot has two
                    main functions: a home screen which displays the current time and the upcoming period and a
                    timetable screen wherein students can navigate their weekly timetable with a joystick. There is
                    also a mounting slot on the top for students to customise their bot with a cute animal figurine.
                </p>
                <p>
                    <a className="case-study-inline-link" href="https://projectbeacon.org.au/workshops/backpack-pal" target="_blank" rel="noreferrer">
                        View the workshop
                    </a>
                </p>
                {renderImages(['backpackPalTrio', 'backpackPalOnBag'])}
            </CaseStudySection>

            <CaseStudySection title="In the Classroom">
                {renderImages(['classroom'])}
            </CaseStudySection>

            <Lightbox image={lightbox.image} onClose={lightbox.close} />
        </CaseStudyLayout>
    );
};

export default ProjectBeacon;
