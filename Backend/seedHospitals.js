const mongoose = require('mongoose');
mongoose.pluralize(null);
const bcrypt = require('bcryptjs');
const { User } = require('./models/user');
const { Hospital } = require('./models/hospital');
require('dotenv').config();

const connectionString = process.env.CONNECTION_STRING || 'mongodb://127.0.0.1:27017/';

const hospitals = [
    {
        user: {
            name: 'Apollo Hospital',
            email: 'apollo@hospital.com',
            password: 'hospital#1234',
            phone: '9876543201',
            city: 'Mumbai',
        },
        hospital: {
            hospitalemail: 'apollo@hospital.com',
            name: 'Apollo Hospital',
            doctor_name: 'Dr. Rajesh Kumar',
            speciality: 'Cardiology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543201,
            address: '123 Marine Drive, Mumbai',
            city: 'Mumbai',
            lat: 19.0760,
            long: 72.8777,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Fortis Hospital',
            email: 'fortis@hospital.com',
            password: 'hospital#1234',
            phone: '9876543202',
            city: 'Delhi',
        },
        hospital: {
            hospitalemail: 'fortis@hospital.com',
            name: 'Fortis Hospital',
            doctor_name: 'Dr. Priya Sharma',
            speciality: 'Neurology',
            timing: '8:00 AM - 4:00 PM',
            mobile: 9876543202,
            address: '45 Shalimar Bagh, Delhi',
            city: 'Delhi',
            lat: 28.7041,
            long: 77.1025,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'AIIMS Hospital',
            email: 'aiims@hospital.com',
            password: 'hospital#1234',
            phone: '9876543203',
            city: 'Delhi',
        },
        hospital: {
            hospitalemail: 'aiims@hospital.com',
            name: 'AIIMS Hospital',
            doctor_name: 'Dr. Suresh Patel',
            speciality: 'Orthopedics',
            timing: '10:00 AM - 6:00 PM',
            mobile: 9876543203,
            address: '1 Ansari Nagar, Delhi',
            city: 'Delhi',
            lat: 28.5672,
            long: 77.2100,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Manipal Hospital',
            email: 'manipal@hospital.com',
            password: 'hospital#1234',
            phone: '9876543204',
            city: 'Bangalore',
        },
        hospital: {
            hospitalemail: 'manipal@hospital.com',
            name: 'Manipal Hospital',
            doctor_name: 'Dr. Anita Rao',
            speciality: 'Oncology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543204,
            address: '98 HAL Airport Road, Bangalore',
            city: 'Bangalore',
            lat: 12.9716,
            long: 77.5946,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Narayana Hospital',
            email: 'narayana@hospital.com',
            password: 'hospital#1234',
            phone: '9876543205',
            city: 'Kolkata',
        },
        hospital: {
            hospitalemail: 'narayana@hospital.com',
            name: 'Narayana Hospital',
            doctor_name: 'Dr. Vikram Singh',
            speciality: 'Pediatrics',
            timing: '8:00 AM - 4:00 PM',
            mobile: 9876543205,
            address: '258 Bypass Road, Kolkata',
            city: 'Kolkata',
            lat: 22.5726,
            long: 88.3639,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Max Hospital',
            email: 'max@hospital.com',
            password: 'hospital#1234',
            phone: '9876543206',
            city: 'Chennai',
        },
        hospital: {
            hospitalemail: 'max@hospital.com',
            name: 'Max Hospital',
            doctor_name: 'Dr. Meena Iyer',
            speciality: 'Dermatology',
            timing: '10:00 AM - 6:00 PM',
            mobile: 9876543206,
            address: '12 Anna Salai, Chennai',
            city: 'Chennai',
            lat: 13.0827,
            long: 80.2707,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Kokilaben Hospital',
            email: 'kokilaben@hospital.com',
            password: 'hospital#1234',
            phone: '9876543207',
            city: 'Mumbai',
        },
        hospital: {
            hospitalemail: 'kokilaben@hospital.com',
            name: 'Kokilaben Hospital',
            doctor_name: 'Dr. Arun Desai',
            speciality: 'Gastroenterology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543207,
            address: '4 Andheri West, Mumbai',
            city: 'Mumbai',
            lat: 19.1136,
            long: 72.8697,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Lilavati Hospital',
            email: 'lilavati@hospital.com',
            password: 'hospital#1234',
            phone: '9876543208',
            city: 'Mumbai',
        },
        hospital: {
            hospitalemail: 'lilavati@hospital.com',
            name: 'Lilavati Hospital',
            doctor_name: 'Dr. Ravi Mehta',
            speciality: 'Urology',
            timing: '8:00 AM - 4:00 PM',
            mobile: 9876543208,
            address: 'A-791 Bandra, Mumbai',
            city: 'Mumbai',
            lat: 19.0544,
            long: 72.8405,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Medanta Hospital',
            email: 'medanta@hospital.com',
            password: 'hospital#1234',
            phone: '9876543209',
            city: 'Gurgaon',
        },
        hospital: {
            hospitalemail: 'medanta@hospital.com',
            name: 'Medanta Hospital',
            doctor_name: 'Dr. Kavita Joshi',
            speciality: 'Endocrinology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543209,
            address: 'CH Baktawar Singh Road, Gurgaon',
            city: 'Gurgaon',
            lat: 28.4595,
            long: 77.0266,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Wockhardt Hospital',
            email: 'wockhardt@hospital.com',
            password: 'hospital#1234',
            phone: '9876543210',
            city: 'Hyderabad',
        },
        hospital: {
            hospitalemail: 'wockhardt@hospital.com',
            name: 'Wockhardt Hospital',
            doctor_name: 'Dr. Sanjay Reddy',
            speciality: 'Pulmonology',
            timing: '10:00 AM - 6:00 PM',
            mobile: 9876543210,
            address: '7 Banjara Hills, Hyderabad',
            city: 'Hyderabad',
            lat: 17.3850,
            long: 78.4867,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Ruby Hall Clinic',
            email: 'rubyhall@hospital.com',
            password: 'hospital#1234',
            phone: '9876543211',
            city: 'Pune',
        },
        hospital: {
            hospitalemail: 'rubyhall@hospital.com',
            name: 'Ruby Hall Clinic',
            doctor_name: 'Dr. Pooja Kulkarni',
            speciality: 'Gynecology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543211,
            address: '40 Sassoon Road, Pune',
            city: 'Pune',
            lat: 18.5204,
            long: 73.8567,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Jaslok Hospital',
            email: 'jaslok@hospital.com',
            password: 'hospital#1234',
            phone: '9876543212',
            city: 'Mumbai',
        },
        hospital: {
            hospitalemail: 'jaslok@hospital.com',
            name: 'Jaslok Hospital',
            doctor_name: 'Dr. Nikhil Shah',
            speciality: 'Nephrology',
            timing: '8:00 AM - 4:00 PM',
            mobile: 9876543212,
            address: '15 Dr G Deshmukh Marg, Mumbai',
            city: 'Mumbai',
            lat: 18.9726,
            long: 72.8081,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Sankara Nethralaya',
            email: 'sankara@hospital.com',
            password: 'hospital#1234',
            phone: '9876543213',
            city: 'Chennai',
        },
        hospital: {
            hospitalemail: 'sankara@hospital.com',
            name: 'Sankara Nethralaya',
            doctor_name: 'Dr. Lakshmi Nair',
            speciality: 'Ophthalmology',
            timing: '9:00 AM - 5:00 PM',
            mobile: 9876543213,
            address: '18 College Road, Chennai',
            city: 'Chennai',
            lat: 13.0732,
            long: 80.2609,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Breach Candy Hospital',
            email: 'breachcandy@hospital.com',
            password: 'hospital#1234',
            phone: '9876543214',
            city: 'Mumbai',
        },
        hospital: {
            hospitalemail: 'breachcandy@hospital.com',
            name: 'Breach Candy Hospital',
            doctor_name: 'Dr. Alok Bose',
            speciality: 'Psychiatry',
            timing: '10:00 AM - 6:00 PM',
            mobile: 9876543214,
            address: '60 Bhulabhai Desai Road, Mumbai',
            city: 'Mumbai',
            lat: 18.9719,
            long: 72.8056,
            status: 'Approved',
        }
    },
    {
        user: {
            name: 'Christian Medical College',
            email: 'cmc@hospital.com',
            password: 'hospital#1234',
            phone: '9876543215',
            city: 'Vellore',
        },
        hospital: {
            hospitalemail: 'cmc@hospital.com',
            name: 'Christian Medical College',
            doctor_name: 'Dr. Thomas George',
            speciality: 'General Medicine',
            timing: '8:00 AM - 4:00 PM',
            mobile: 9876543215,
            address: 'IDA Scudder Road, Vellore',
            city: 'Vellore',
            lat: 12.9249,
            long: 79.1325,
            status: 'Approved',
        }
    },
];

mongoose.connect(connectionString, {
    dbName: 'Hospital_App'
}).then(async () => {
    console.log('Connected to database. Seeding hospitals...');
    console.log('-----------------------------------');

    let created = 0;
    let skipped = 0;

    for (const data of hospitals) {
        // Check if user already exists
        const existingUser = await User.findOne({ email: data.user.email });
        if (existingUser) {
            console.log(`SKIP: User ${data.user.email} already exists`);
            skipped++;
            continue;
        }

        // Create the hospital user account
        const user = new User({
            name: data.user.name,
            email: data.user.email,
            passwordHash: bcrypt.hashSync(data.user.password, 10),
            phone: data.user.phone,
            role: 'Hospital',
            city: data.user.city,
            status: 'Approved',
        });
        await user.save();

        // Create the hospital record
        const hospital = new Hospital(data.hospital);
        await hospital.save();

        console.log(`CREATED: ${data.hospital.name} (${data.user.email})`);
        created++;
    }

    console.log('-----------------------------------');
    console.log(`Done! Created: ${created} | Skipped: ${skipped}`);
    console.log('-----------------------------------');
    console.log('All hospital login password: hospital#1234');
    process.exit(0);
}).catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
