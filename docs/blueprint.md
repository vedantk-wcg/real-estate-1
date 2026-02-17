# **App Name**: ProjectLink

## Core Features:

- User Authentication: Secure user authentication with role-based access control (Super Admin, Project Admin, Project User) integrated with Firebase Authentication. Forced password change on first login.
- Project Management: Super Admins can create, edit, and archive projects with metadata (client, consultants, contractors, etc.).
- Document Management: Hierarchical folder structure for Drawings and Checklists. Super Admins and Project Admins can upload, organize, and manage documents.
- File Access: Role-based access control ensures users can only access project documents relevant to their assigned projects. Firebase Storage will manage this access control.
- Mobile Access: Access project documents and checklists on the go using a responsive mobile interface or Android App
- Admin Dashboard: A dashboard to view and download key metrics with role-based access.

## Style Guidelines:

- Primary color: Dark navy blue (#243A73) to convey professionalism and trust, in line with managing sensitive project documentation.
- Background color: Light gray (#F0F4F7) for a clean, uncluttered interface that minimizes distraction and promotes focus on documents.
- Accent color: Deep orange (#C54B08) to draw attention to interactive elements and important actions, ensuring crucial features are easily discoverable.
- Body and headline font: 'Inter', a versatile sans-serif, will ensure the interface looks clean, modern, and is highly readable on different screen sizes.
- Use clear, professional icons to represent document types, folders, and actions. Icons should be consistent in style and aligned with the overall design.
- Responsive grid layout to adapt seamlessly to different screen sizes (desktop, tablet, mobile). Prioritize content hierarchy with clear visual separation between sections.
- Subtle animations for transitions and loading states to provide feedback to the user and enhance the overall user experience (e.g., smooth folder expansion/collapse).