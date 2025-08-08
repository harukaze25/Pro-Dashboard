import { db } from '../server/db';
import { eq } from 'drizzle-orm';
import { 
  users, 
  projects, 
  timelineWeeks, 
  messages, 
  deliverables, 
  feedback, 
  supportTickets 
} from '../shared/schema';

async function seedDemoData() {
  try {
    console.log('🌱 Seeding demo data...');

    // Check if demo user exists, create if not
    let demoUser = await db.select().from(users).where(eq(users.id, 'demo-user-1')).then(rows => rows[0]);
    
    if (!demoUser) {
      [demoUser] = await db.insert(users).values({
        id: 'demo-user-1',
        username: 'john.smith',
        email: 'john.smith@acmecorp.com',
        firstName: 'John',
        lastName: 'Smith',
        company: 'Acme Corp',
        profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100'
      }).returning();
    }

    // Check if demo project exists, create if not
    let demoProject = await db.select().from(projects).where(eq(projects.id, 'demo-project-1')).then(rows => rows[0]);
    
    if (!demoProject) {
      [demoProject] = await db.insert(projects).values({
        id: 'demo-project-1',
        clientId: demoUser.id,
        name: 'Project Alpha Dashboard',
        description: 'Custom e-commerce platform with advanced inventory management',
        type: 'E-commerce Platform',
        timeline: '8 weeks',
        teamSize: '4 specialists',
        status: 'active',
        startDate: new Date('2024-01-15'),
        progress: 25
      }).returning();
    }

    // Create timeline weeks
    const weekData = [
      {
        projectId: demoProject.id,
        weekNumber: 1,
        title: 'Discovery & Planning',
        description: 'Requirements gathering, stakeholder interviews, and technical architecture planning.',
        status: 'completed' as const,
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-01-21'),
        progress: 100,
        tasks: ['Requirements document completed', 'Technical architecture finalized', 'Project timeline approved']
      },
      {
        projectId: demoProject.id,
        weekNumber: 2,
        title: 'Design & Wireframes',
        description: 'Creating user interface designs, wireframes, and interactive prototypes.',
        status: 'in_progress' as const,
        startDate: new Date('2024-01-22'),
        endDate: new Date('2024-01-28'),
        progress: 60,
        tasks: ['User journey mapping completed', 'Wireframes in progress', 'High-fidelity mockups pending']
      },
      {
        projectId: demoProject.id,
        weekNumber: 3,
        title: 'Development Phase 1',
        description: 'Core functionality development including user authentication and product catalog.',
        status: 'todo' as const,
        startDate: new Date('2024-01-29'),
        endDate: new Date('2024-02-04'),
        progress: 0,
        tasks: ['Database setup', 'User authentication system', 'Product catalog development']
      }
    ];

    for (const week of weekData) {
      await db.insert(timelineWeeks).values(week);
    }

    // Create demo messages
    const messageData = [
      {
        projectId: demoProject.id,
        senderId: null,
        senderType: 'agent',
        content: "Hi John! I'm excited to share that we've completed Week 1 ahead of schedule. The requirements document is ready for your review in the Deliverables tab.",
        messageType: 'text'
      },
      {
        projectId: demoProject.id,
        senderId: demoUser.id,
        senderType: 'client',
        content: "That's fantastic! I'll review it today. Quick question - will the inventory management system support bulk operations?",
        messageType: 'text'
      },
      {
        projectId: demoProject.id,
        senderId: null,
        senderType: 'agent',
        content: "Absolutely! The system will support bulk import/export, batch updates, and automated reorder points. I've added these details to the technical specifications document. 🚀",
        messageType: 'text'
      }
    ];

    for (const message of messageData) {
      await db.insert(messages).values(message);
    }

    // Create demo deliverables
    const deliverableData = [
      {
        projectId: demoProject.id,
        uploadedBy: null,
        fileName: 'Project Requirements Document v2.1.pdf',
        filePath: '/uploads/requirements-v2.1.pdf',
        fileSize: 2400000,
        fileType: 'application/pdf',
        description: 'Complete technical and functional requirements for the e-commerce platform.',
        version: '2.1',
        status: 'new'
      },
      {
        projectId: demoProject.id,
        uploadedBy: null,
        fileName: 'User Journey Wireframes.figma',
        filePath: '/uploads/wireframes.figma',
        fileSize: 1800000,
        fileType: 'application/figma',
        description: 'Interactive wireframes showing user flows for product discovery and checkout.',
        version: '1.0',
        status: 'in_review'
      }
    ];

    for (const deliverable of deliverableData) {
      await db.insert(deliverables).values(deliverable);
    }

    console.log('✅ Demo data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding demo data:', error);
  }
}

seedDemoData();