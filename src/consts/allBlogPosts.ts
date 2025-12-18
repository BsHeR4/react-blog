import type { BlogCardPropsInterface } from "../interfaces";

export const allBlogPosts: Array<BlogCardPropsInterface> = [
    {
        id: "1",
        title: "Grid system for better Design User Interface",
        author: "Olivia Rhye",
        description: "How do you create compelling presentations that wow your colleagues and impress your managers?",
        publishDate: "1 Jan 2023",
        img: "/assets/imgs/RecentBlogPosts/GridSystem.png",
        tags: [
            { title: "Design", color: "purple" },
            { title: "Research", color: "blue" },
            { title: "Presentation", color: "pink" },
        ],
        content: [
            {
                type: "paragraph",
                content: [
                    {
                        text: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go."
                    },
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/grid.png",
                caption: "Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
                alt: "grid image"
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Column grid involves dividing a page into vertical columns. UI elements and content are then aligned to these columns."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Modular grid extends the column grid further by adding rows to it. This intersection of columns and rows make up modules to which elements and content are aligned. Modular grids are great for ecommerce and listing pages, as rows are repeatable to accommodate browsing."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Hierarchical grid: Content is organized by importance using columns, rows, and modules. The most important elements and pieces of content take up the biggest pieces of the grid."
                    }
                ]
            },
            {
                type: "heading",
                level: 2,
                content: [
                    {
                        text: "Breaking Down the Grid"
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Columns: ", bold: true
                    },
                    {
                        text: "Columns take up most of the real estate in a grid. Elements and content are placed in columns. To adapt to any screen size, column widths are generally defined with percentages rather than fixed values and the number of columns will vary. For example, a grid on a mobile device might have 4 columns and a grid on a desktop might have 12 columns."
                    },
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Gutters: ", bold: true
                    },
                    {
                        text: "The gutter is the space between columns that separates elements and content from different columns. Gutter widths are fixed values but can change based on different breakpoints. For example, wider gutters are appropriate for larger screens, whereas smaller gutters are appropriate for smaller screens like mobile."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/columnGutter.png",
                caption: "Three elements make up any grid: (1) columns, (2) gutters, and (3) margins.",
                alt: "columns gutters margins image"
            },
            {
                type: "heading",
                level: 2,
                content: [
                    {
                        text: "Examples of Grids in Use"
                    }
                ]
            },
            {
                type: "heading",
                level: 3,
                content: [
                    {
                        text: "Example 1: Hierarchical Grid"
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Our first example is from ",
                    },
                    {
                        text: "The New York Times ", link: "https://www.figma.com/exit?url=https%3A%2F%2Fwww.nytimes.com%2F"
                    },
                    {
                        text: "This screen utilizes a hierarchical grid to create a newspaper-like reading experience. At desktop screen size, two main columns make up the hierarchical grid. The most important news story takes up the most space in the grid, the left column, followed by secondary and tertiary stories, which take up the smaller column and modules on the right."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/newYorkTimes.png",
                caption: "The New York Times uses a hierarchical grid to achieve its newspaper-like reading experience. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                alt: "new york times image",
            },
            {
                type: "heading",
                level: 3,
                content: [
                    {
                        text: "Example 2: Column Grid"
                    }
                ]

            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Our second example is from "
                    },
                    {
                        text: "Ritual.com", link: "https://ritual.com/"
                    },
                    {
                        text: ", a vitamin company. This design uses a column grid to create an attractive visual experience. At this screen size, four consistently sized columns make up the grid structure and elements are aligned to and within these columns. The gutters, the spaces in between the columns, are also consistently sized and help the user visually separate the different products. The margins are independently sized and are the same between the left and right sides."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/ritual.png",
                caption: "Ritual’s four-column grid makes scanning products easy. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                alt: "ritual image"
            },
            {
                type: "heading",
                level: 3,
                content: [
                    {
                        text: "Example 3: Modular Grid"
                    }
                ]

            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Our third example is from "
                    },
                    {
                        text: "Behance, ", link: "https://www.behance.net/"
                    },
                    {
                        text: "a design library. The site’s design uses a modular grid to create a pleasant browsing experience. At desktop size, rows are made up of 4 consistently sized modules. Horizontal gutters are slightly thicker than vertical gutters and the margins are consistently sized on the left and right of the design. Like in previous example, the gutters visually separate each element."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/behance.png",
                caption: "Behance’s design uses a modular grid, which allows users to easily browse. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                alt: "Behance’s image"
            },
            {
                type: "heading",
                level: 3,
                content: [
                    {
                        text: "Example 4: Breaking the Grid"
                    }
                ]

            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Our last example is "
                    },
                    {
                        text: "Shrine from Google’s Material Studies. ", link: "https://m2.material.io/design/material-studies/shrine.html#product-architecture"
                    },
                    {
                        text: "This design uses a column grid, as we can see based on the left navigation, which is 2 columns wide. Look closely and you will see that some product images settle to the margins, while others do not. Breaking the grid like this makes it challenging to focus or quickly scan product images and calls more attention to some products over others. It is okay to break the grid every so often, as long as you have a valid reason for it."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/breakingGrid.png",
                caption: "Breaking the grid produces a chaotic browsing experience for users. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                alt: "Breaking the grid image"
            },
            {
                type: "heading",
                level: 3,
                content: [
                    {
                        text: "Benefits of the Grid"
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Using a grid benefits both end users and the designers alike:"
                    }
                ]
            },
            {
                type: "list",
                items: [
                    [
                        {
                            text: "Designers can quickly put together well-aligned interfaces."
                        }
                    ],
                    [
                        {
                            text: "Users can easily scan predictable grid-based interfaces."
                        }
                    ],
                    [
                        {
                            text: "A good grid is easy to adapt to various screen sizes and orientations. In fact, grid layouts are an essential component of "
                        },
                        {
                            text: "responsive web design. ", link: "https://www.nngroup.com/articles/responsive-web-design-definition/",
                        },
                        {
                            text: "Responsive design uses breakpoints to determine the screen size threshold at which the layout should change. For example, a desktop screen may have 12 grid columns, which may be stacked on mobile so that the resulting layout has only 4 columns."
                        }
                    ]
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/gridBenefits.png",
                caption: "At the mobile size, Behance’s one-column grid (left) was reflowed into a four-column grid structure (right).",
                alt: "grid benefits image"
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Even more importantly, the grid is not a throw-away concept. It is used by both designers and developers alike. Be sure to communicate with your developers the grid structure used when creating the design, so they can implement it accordingly."
                    }
                ]
            },
            {
                type: "heading",
                level: 2,
                content: [
                    {
                        text: "Choosing and Setting Up Your Grid"
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "How you use and set up a grid is fundamental to creating well thought out layouts and experiences for your user."
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Choose the right grid for your needs. ", bold: true,
                    },
                    {
                        text: "Take time to think through what type of grid ­— column, modular, or hierarchical — best suits your needs. A hierarchical grid may be the best fit if one item on your page will always be more important than the surrounding elements. For example, hierarchical grids are great for online news platforms. If the content you need to display is highly variable, consider using a basic column or modular grid, as these provide lots of flexibility when designing. For example, elements and content can span across multiple columns or modules or just one to fit design needs."
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Spend time setting up your grid. ", bold: true,
                    },
                    {
                        text: "Once you have figured out what type of grid will work well for your needs, start setting it up. Determine the number of columns and the margin and gutter sizes relative to your screen sizes. You will most likely want to prepare for mobile, tablet, and desktop screens. A 12-column grid at laptop or desktop size is generally flexible enough for most design needs. The number of columns will decrease as your device size decreases. Wireframing tools like Sketch and Figma have quick and easy ways to set up and edit your grid, even after you have started designing."
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/figma.png",
                caption: "Easily set the number of columns, the gutter size, and margin size in Figma.",
                alt: "figma image"
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Always place content within columns, not gutters.", bold: true
                    },
                    {
                        text: "The gutters should remain empty as you place elements on the grid in order to clearly separate and align content and elements.",
                    }
                ]
            },
            {
                type: "image",
                src: "/assets/imgs/AllBlogPosts/content.png",
                caption: "Content or elements should be placed within and across columns, not gutters.",
                alt: "content position image"
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Consider using an 8px grid system.", bold: true
                    },
                    {
                        text: "For most common devices, the screen size in pixels is a multiple of 8. Keeping grid-component values at a multiple of 8 will generally make it easier to scale and implement a grid."
                    },
                ]
            },
            {
                type: "heading",
                level: 2,
                content: [
                    {
                        text: "Conclusion"
                    }
                ]
            },
            {
                type: "paragraph",
                content: [
                    {
                        text: "Grids not only provide designers a structure on which to base layouts, but they also improve readability and scannability for end users. Use a good grid system that easily adapts to various screen sizes."
                    }
                ]
            }
        ]
    },
    // {
    //     id: "2",
    //     author: "Phoenix Baker",
    //     description: "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get",
    //     publishDate: "1 Jan 2023",
    //     tags: [
    //         { title: "Design", color: "indigo" },
    //         { title: "Research", color: "pink" },
    //     ],
    //     title: "Migrating to Linear 101",
    //     img: "/assets/imgs/RecentBlogPosts/Migrating.png",

    // },
    // {
    //     id: "3",
    //     author: "Lana Steiner",
    //     description: "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag",
    //     publishDate: "1 Jan 2023",
    //     tags: [
    //         { title: "Design", color: "green" },
    //         { title: "Research", color: "pink" },
    //     ],
    //     title: "Building your API Stack",
    //     img: "/assets/imgs/RecentBlogPosts/Building.png",

    // },
    // {
    //     id: "4",
    //     author: "Olivia Rhye",
    //     description: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
    //     publishDate: "1 Jan 2023",
    //     tags: [
    //         { title: "Design", color: "purple" },
    //         { title: "Interface", color: "pink" },
    //     ],
    //     title: "Grid system for better Design User Interface",
    //     img: "/assets/imgs/RecentBlogPosts/GridSystem.png",

    // },
    // {
    //     id: "5",
    //     author: "Maxim Orgiyan",
    //     description: "We often get asked about the possibility of using partitioning with SODA collections. Today, this can be done with just a bit of initial setup, by using the “mapped collection” feature of SODA.",
    //     publishDate: "20 November 2025",
    //     tags: [
    //         {
    //             title: "database",
    //             color: "green"
    //         },
    //         {
    //             title: "oracle",
    //             color: "red"
    //         }
    //     ],
    //     title: "SODA with partitioning",
    //     img: "/assets/imgs/AllBlogPosts/oracle.jpg",

    // },
    // {
    //     id: "6",
    //     author: "Maxim Orgiyan",
    //     description: "We often get asked about the possibility of using partitioning with SODA collections. Today, this can be done with just a bit of initial setup, by using the “mapped collection” feature of SODA.",
    //     publishDate: "20 November 2025",
    //     tags: [
    //         {
    //             title: "database",
    //             color: "green"
    //         },
    //         {
    //             title: "oracle",
    //             color: "red"
    //         }
    //     ],
    //     title: "SODA with partitioning",
    //     img: "/assets/imgs/AllBlogPosts/oracle.jpg",

    // },
]