import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openai: "3.0.0",
        info:{
            title:"task Manager API",
            version:"1.0.0",
            description : "API for managing tasks with authentication and role-based access"
        },
        servers:[
            {
                url:"http://localhost:5000"
            }
        ],
        components:{
            securitySchemes:{
                bearerAuth:{
                    type:"http",
                    Scheme:"bearer",
                    bearerFormat:"JWT"
                }
            }
        },
        security:[
            {
                bearerAuth:[]
            }
        ]
    },
    apis:["./src/**/*.js"]
};

export const swaggerSpec = swaggerJsdoc(options);