require("dotenv").config();

module.exports = {
    development: {
        username: "root",
        password: null,
        database: "taskflow_api_db",
        host: "localhost",
        port: 3306,
        dialect: "mysql",
        logging: false,

        define: {
            underscored: false,
            timestamps: true
        }
    },

    test: {
        username: "root",
        password: null,
        database: "database_test",
        host: "127.0.0.1",
        dialect: "mysql"
    },

    production: {
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 4000,
        dialect: "mysql",
        logging: false,

        dialectOptions: {
            ssl: {
                minVersion: "TLSv1.2",
                rejectUnauthorized: true
            }
        },

        define: {
            underscored: false,
            timestamps: true
        }
    }
};




// require("dotenv").config()
// module.exports = {
//   development: {
//     username: process.env.DB_USERNAME || "root",
//     password: process.env.DB_PASSWORD || null,
//     database: process.env.DB_NAME || "taskflow_api_db",
//     host: process.env.DB_HOST || "localhost",
//     port: process.env.DB_PORT || 3306,
//     dialect: process.env.DB_DIALECT || "mysql",
    
//     logging: false,
//     define: {
//       underscored: false,
//       timestamps: true
//     }
//   },
//   test: {
//     username: "root",
//     password: null,
//     database: "database_test",
//     host: "127.0.0.1",
//     dialect: "mysql"
//   },
//   production: {
//     username: process.env.DB_USERNAME,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT || 4000,
//     dialect: "mysql",
//     logging: false,

//     dialectOptions: {
//       ssl: {
//         minVersion: "TLSv1.2",
//         rejectUnauthorized: true
//       }
//     },

//     define: {
//       underscored: false,
//       timestamps: true
//     }
//   }
// } 
