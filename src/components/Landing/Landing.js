import React, { useContext, useEffect, useState } from 'react';
import { Button } from '@material-ui/core';
import { NavHashLink as NavLink } from 'react-router-hash-link';
import { makeStyles } from '@material-ui/core/styles';

import './Landing.css';
import { ThemeContext } from '../../contexts/ThemeContext';
import { headerData } from '../../data/headerData';
import { socialsData } from '../../data/socialsData';

import {
    FaLinkedin,
    FaGithub,
    FaJava,
    FaAngular,
    FaDocker,
    FaGitAlt
} from 'react-icons/fa';
import { SiSpring, SiJavascript,SiPostman, } from 'react-icons/si';

const introLineTokens = [
    <span key="i1" className="code-object">System.out</span>,
    <span key="i2" className="code-function">.println</span>,
    <span key="i3">(</span>,
    '"',
    'H','i',' ',
     't','h','e','r','e',' ','w','e','l','c','o','m','e',' ', 't','o',' ', 'm','y',' ', 'p','r','o','t','f','o','l','i','o','!',
    <span key="i5">);</span>
];

const bioBlockTokens = [
    "\n\n",
    <span key="b2" className="code-keyword">public</span>,
    <span key="b3"> </span>,
    <span key="b4" className="code-keyword">void</span>,
    <span key="b5"> </span>,
    <span key="b6" className="code-function">aboutMe</span>,
    <span key="b7">() {'{'}</span>,
    "\n    ",
    <span key="b9" className="code-type">String</span>,
    <span key="b10"> </span>,
    <span key="b11" className="code-variable">bio</span>,
    <span key="b12"> = </span>,
    <span key="b13" className="code-string">"I am passionate about web development and programming in general. I started my journey as a web developer with YouCode in 2024. I am working on crafting my skills and experience in this wonderful field! Let us get in touch!"</span>,
    <span key="b14">;\n    </span>,
    <span key="b15" className="code-object">System.out</span>,
    <span key="b16" className="code-function">.println</span>,
    <span key="b17">(</span>,
    <span key="b18" className="code-variable">bio</span>,
    <span key="b19">);\n</span>,
    <span key="b20">{'}'}</span>
];


function Landing() {
    const { theme } = useContext(ThemeContext);

    const [displayedIntro, setDisplayedIntro] = useState([]);
    const [displayedBio, setDisplayedBio] = useState([]);

    const useStyles = makeStyles((t) => ({
        resumeBtn: {
            color: theme.primary,
            borderRadius: '30px',
            textTransform: 'inherit',
            textDecoration: 'none',
            width: '150px',
            fontSize: '1rem',
            fontWeight: '500',
            height: '50px',
            fontFamily: 'var(--primaryFont)',
            border: `3px solid ${theme.primary}`,
            transition: '100ms ease-out',
            '&:hover': {
                backgroundColor: theme.tertiary,
                color: theme.secondary,
                border: `3px solid ${theme.tertiary}`,
            },
            [t.breakpoints.down('sm')]: {
                width: '180px',
            },
        },
        contactBtn: {
            backgroundColor: theme.primary,
            color: theme.secondary,
            borderRadius: '30px',
            textTransform: 'inherit',
            textDecoration: 'none',
            width: '150px',
            height: '50px',
            fontSize: '1rem',
            fontWeight: '500',
            fontFamily: 'var(--primaryFont)',
            border: `3px solid ${theme.primary}`,
            transition: '100ms ease-out',
            '&:hover': {
                backgroundColor: theme.secondary,
                color: theme.tertiary,
                border: `3px solid ${theme.tertiary}`,
            },
            [t.breakpoints.down('sm')]: {
                display: 'none',
            },
        },
    }));

    const classes = useStyles();

    useEffect(() => {
        let introIndex = 0;
        let bioIndex = 0;
        let introInterval;
        let bioInterval;
        let delayTimeout;

        introInterval = setInterval(() => {
            introIndex += 1;
            setDisplayedIntro(introLineTokens.slice(0, introIndex));

            if (introIndex >= introLineTokens.length) {
                clearInterval(introInterval);
                delayTimeout = setTimeout(() => {
                    bioInterval = setInterval(() => {
                        bioIndex += 1;
                        setDisplayedBio(bioBlockTokens.slice(0, bioIndex));

                        if (bioIndex >= bioBlockTokens.length) {
                            clearInterval(bioInterval);
                        }
                    }, 50);
                }, 1500);
            }
        }, 40);

        return () => {
            clearInterval(introInterval);
            clearInterval(bioInterval);
            clearTimeout(delayTimeout);
        };
    }, []);

    const typingComplete =
        displayedIntro === introLineTokens && displayedBio === bioBlockTokens;

    const javaBadges = [
        { id: 'java', icon: <FaJava />, label: 'Java' },
        { id: 'spring', icon: <SiSpring />, label: 'Spring' },
        { id: 'js', icon: <SiJavascript />, label: 'React' },
        { id: 'angular', icon: <FaAngular/>, label: 'Angular'},
        { id: 'docker', icon: <FaDocker/>, label: 'Docker'},
        { id: 'git', icon: <FaGitAlt/>, label: 'Git'},
        { id: 'postman', icon: <SiPostman/>, label: 'Postman'},
    ];

    return (
        <div className='landing'>
            <div className='landing--container'>
                <div className='landing--container-left'>
                    <div className='landing--profileCard'>
                        <div className='landing--profileGlow' />
                        <img
                            src={headerData.image}
                                alt={`${headerData.name} portrait`}
                            className='landing--profileImg'
                            style={{ borderColor: theme.secondary }}
                        />
                        <div className='landing--badgeRow'>
                            {javaBadges.map((badge) => (
                                <span
                                    key={badge.id}
                                    className='landing--badge'
                                >
                                    {badge.icon}
                                    <span>{badge.label}</span>
                                </span>
                            ))}
                        </div>
                        <div className='landing--socialStack'>
                            {socialsData.linkedIn && (
                                <a
                                    href={socialsData.linkedIn}
                                    target='_blank'
                                    rel='noreferrer'
                                    aria-label='LinkedIn'
                                >
                                    <FaLinkedin />
                                </a>
                            )}
                            {socialsData.github && (
                                <a
                                    href={socialsData.github}
                                    target='_blank'
                                    rel='noreferrer'
                                    aria-label='GitHub'
                                >
                                    <FaGithub />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
                <div className='landing--container-right'>
                    <div
                        className='lcr--content'
                        style={{ color: theme.tertiary }}
                    >
                        <span className='landing--eyebrow'>
                            <FaJava /> Java & Web Developer
                        </span>
                        <h1 className='landing--headline'>{headerData.name}</h1>
                        <p className='landing--lead'>{headerData.desciption}</p>

                        <div
                            className='landing--editor'
                            style={{ borderColor: theme.primary }}
                            aria-live='polite'
                        >
                            <div className='landing--editor-header'>
                                <span className='landing--editor-dot landing--editor-dot__red' />
                                <span className='landing--editor-dot landing--editor-dot__yellow' />
                                <span className='landing--editor-dot landing--editor-dot__green' />
                                <span className='landing--editor-title'>Saad.java</span>
                            </div>
                            <pre className='landing--editor-code'>
                                {displayedIntro}
                                {displayedBio}
                                <span
                                    className={`landing--editor-caret${typingComplete ? ' landing--editor-caret--hidden' : ''}`}
                                />
                            </pre>
                        </div>

                        <div className='landing--stackRow'>
                            <div className='landing--stackCard'>
                                <span className='landing--stackLabel'>Java Focus</span>
                                <strong>Backend APIs · Spring</strong>
                            </div>
                            <div className='landing--stackCard'>
                                <span className='landing--stackLabel'>Frontend</span>
                                <strong>React · Angular</strong>
                            </div>
                        </div>

                        <div className='lcr-buttonContainer'>
                            {headerData.resumePdf && (
                                <a
                                    href={headerData.resumePdf}
                                    download='resume'
                                    target='_blank'
                                    rel='noreferrer'
                                >
                                    <Button className={classes.resumeBtn}>
                                        Download CV
                                    </Button>
                                </a>
                            )}
                            <NavLink
                                to='/#contacts'
                                smooth={true}
                                spy='true'
                                duration={2000}
                            >
                                <Button className={classes.contactBtn}>
                                    Contact
                                </Button>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Landing;
