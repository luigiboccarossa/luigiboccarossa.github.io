const PROJECTS = [
    {
        id: 'casuals-montecchio',
        title: 'CASUALS MONTECCHIO',
        description: "Logo created for the organised fan group of my town’s team, K-sport Montecchio Gallo.",
        cardImage: 'img/project-casuals.jpg',
        detailImage: 'img/project-casuals.jpg',
        cardContain: true,
        detailContain: true,
        darkBg: false
    },
    {
        id: 'camo-glasses',
        title: 'CAMO GLASSES',
        description: '3D modelling project created with Rhinoceros',
        cardImage: 'img/project-camo-card.jpg',
        detailImage: 'img/project-camo-detail.jpg',
        detailVideo: 'img/Screen Recording 2026-11-25 at 10.19.15.mov',
        cardContain: true,
        detailContain: true,
        darkBg: false
    },
    {
        id: 'controcanto',
        title: 'Controcanto',
        description: "A short film documenting five voices from UNIRSM Design, invited to reflect on what it means to study design within the borders of one of Europe’s smallest states.",
        cardImage: 'img/project-controcanto.jpg',
        detailImage: 'img/project-controcanto.jpg',
        cardContain: true,
        detailContain: true,
        darkBg: false
    },
    {
        id: 'fiamme-sfuggenti',
        title: 'FIAMME SFUGGENTI',
        description: 'Stop-motion project on the theme of fire.',
        cardImage: 'img/project-fiamme-card.jpg',
        detailImage: 'img/project-fiamme-detail.jpg',
        detailVideo: 'img/fiamme_sfuggenti_def2.mp4',
        cardContain: false,
        detailContain: false,
        darkBg: true
    },
    {
        id: 'boccarossa-animation',
        title: 'BOCCAROSSA ANIMATION',
        description: 'Traditional animation made with 67 frames',
        cardImage: 'img/project-animation-card.jpg',
        detailImage: 'img/project-animation-detail.jpg',
        detailVideo: 'img/UntitledBoccarossa.mp4',
        cardContain: false,
        detailContain: false,
        darkBg: true
    },
    {
        id: 'errant',
        title: 'Errant',
        description: 'A cover idea for a literature magazine where every issue explores a different country. All the stories inside are chosen around a single theme, fire.',
        cardImage: 'img/project-errant.jpg',
        detailImage: 'img/project-errant.jpg',
        detailSequence: [
            'img/errant/verde.png',
            'img/errant/rosso.png',
            'img/errant/viola.png',
            'img/errant/blu.png'
        ],
        cardContain: true,
        detailContain: true,
        darkBg: false
    }
];

function getProjectById(id) {
    return PROJECTS.find(function (project) {
        return project.id === id;
    });
}
