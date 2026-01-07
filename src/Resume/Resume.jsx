import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";

// Styles
const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 11,
    fontFamily: "Helvetica",
    lineHeight: 1.5,
  },

  section: {
    marginBottom: 16,
  },

  headerBlock: {
    paddingBottom: 12,
    marginBottom: 18,
    borderBottomWidth: 2,
    borderBottomColor: "#2563EB",
  },

  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2563EB",
  },

  role: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 6,
  },

  subHeader: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 4,
    textTransform: "uppercase",
  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#CBD5E1",
    marginBottom: 8,
  },

  sectionBox: {
    paddingLeft: 10,
    borderLeftWidth: 3,
    borderLeftColor: "#2563EB",
  },

  text: {
    marginBottom: 3,
  },

  link: {
    color: "#2563EB",
  },

  bullet: {
    marginLeft: 10,
    marginBottom: 2,
  },

  projectTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 8,
  },

  tech: {
    fontStyle: "italic",
    marginBottom: 4,
  },
});

// PDF Document
const ResumeDocument = () => (
  <Document>
    <Page style={styles.page}>
      {/* Header */}
      <View style={[styles.section, styles.headerBlock]}>
        <Text style={styles.header}>JIMOH MARIAM TEMILEYI</Text>
        <Text style={styles.role}>Junior Full-Stack MERN Developer</Text>
        <Text style={styles.text}>
          Lagos, Nigeria • 07036693814 • jimohmariam929@gmail.com
        </Text>
        <Text style={styles.text}>
          GitHub:{" "}
          <Text style={styles.link}>https://github.com/jimohmariam</Text>
        </Text>
      </View>

      {/* Summary */}
      <View style={styles.section}>
        <Text style={styles.subHeader}>Professional Summary</Text>
        <View style={styles.divider} />
        <View style={styles.sectionBox}>
          <Text>
            Passionate Junior Full-Stack MERN Developer with hands-on experience
            building responsive, scalable, and user-focused web applications.
            Strong knowledge of MongoDB, Express, React, and Node.js, with a solid
            foundation in RESTful APIs. Adept at translating ideas into
            functional digital solutions.
          </Text>
        </View>
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.subHeader}>Technical Skills</Text>
        <View style={styles.divider} />
        <View style={styles.sectionBox}>
          <Text>Frontend: HTML, CSS, JavaScript, React, Tailwind CSS</Text>
          <Text>Backend: Node.js, Express.js, MongoDB</Text>
          <Text>Tools: Git, GitHub, JWT, REST APIs</Text>
          <Text>Design: Responsive Layouts</Text>
        </View>
      </View>

      {/* Education */}
      <View style={styles.section}>
        <Text style={styles.subHeader}>Education</Text>
        <View style={styles.divider} />
        <View style={styles.sectionBox}>
          <Text>Frontend Development — New Horizon (2024)</Text>
          <Text>Backend Development — New Horizon (Expected 2025)</Text>
          <Text>B.Sc. Mass Communication — Westland University (2024–Present)</Text>
        </View>
      </View>

      {/* Projects */}
      <View style={styles.section}>
        <Text style={styles.subHeader}>Projects</Text>
        <View style={styles.divider} />
        <View style={styles.sectionBox}>
          <Text style={styles.projectTitle}>
            Organic Product eCommerce Website
          </Text>
          <Text style={styles.tech}>
            React • Node.js • Express • MongoDB • Tailwind CSS
          </Text>
          <Text style={styles.bullet}>• Secure authentication and checkout</Text>
          <Text style={styles.bullet}>
            • Product catalog, filtering, and cart functionality
          </Text>
          <Text style={styles.bullet}>
            • Fully responsive UI with Tailwind CSS
          </Text>
          <Text style={styles.bullet}>
            GitHub:{" "}
            <Text style={styles.link}>
              https://github.com/jimohmariam/Organic-Product.git
            </Text>
          </Text>

          <Text style={styles.projectTitle}>
            Konga-like eCommerce Platform (In Progress)
          </Text>
          <Text style={styles.tech}>
            React • Redux • Node.js • MongoDB
          </Text>
          <Text style={styles.bullet}>
            • Multi-category product management system
          </Text>
          <Text style={styles.bullet}>
            • Admin dashboard and checkout workflow
          </Text>

          <Text style={styles.projectTitle}>Resume Builder Web App</Text>
          <Text style={styles.tech}>
            React • TypeScript • Tailwind CSS • Framer Motion
          </Text>
          <Text style={styles.bullet}>
            • Live resume editing with real-time preview
          </Text>
          <Text style={styles.bullet}>
            • PDF export and smooth animations
          </Text>
          <Text style={styles.bullet}>
            GitHub:{" "}
            <Text style={styles.link}>
              https://github.com/jimohmariam/ResumeBuilder.git
            </Text>
          </Text>

          <Text style={styles.projectTitle}>Blogging Platform</Text>
          <Text style={styles.tech}>
            React • Node.js • Express • MongoDB
          </Text>
          <Text style={styles.bullet}>
            • CRUD operations for blog posts
          </Text>
          <Text style={styles.bullet}>
            • Authentication and commenting system
          </Text>
          <Text style={styles.bullet}>
            GitHub:{" "}
            <Text style={styles.link}>
              https://github.com/jimohmariam/Document-Box.git
            </Text>
          </Text>

          <Text style={styles.projectTitle}>Data Management System</Text>
          <Text style={styles.tech}>
            React • Node.js • Express • MongoDB
          </Text>
          <Text style={styles.bullet}>
            • Secure CRUD operations with search and filtering
          </Text>
          <Text style={styles.bullet}>
            GitHub:{" "}
            <Text style={styles.link}>
              https://github.com/jimohmariam/Data-Manager.git
            </Text>
          </Text>

          <Text style={styles.projectTitle}>
            Real Estate Listing Platform
          </Text>
          <Text style={styles.tech}>
            React • Node.js • Express • MongoDB • CSS
          </Text>
          <Text style={styles.bullet}>
            • Property listings, filtering, and detail pages
          </Text>
          <Text style={styles.bullet}>
            GitHub:{" "}
            <Text style={styles.link}>
              https://github.com/jimohmariam/RealEstate.git
            </Text>
          </Text>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.subHeader}>Contact</Text>
        <View style={styles.divider} />
        <View style={styles.sectionBox}>
          <Text>Email: jimohmariam929@gmail.com</Text>
          <Text>Phone: 07036693814</Text>
          <Text>
            GitHub:{" "}
            <Text style={styles.link}>https://github.com/jimohmariam</Text>
          </Text>
        </View>
      </View>
    </Page>
  </Document>
);

// Download Button
const ResumePDF = () => (
  <PDFDownloadLink
    document={<ResumeDocument />}
    fileName="Jimoh_Mariam_Resume.pdf"
    style={{
      padding: "10px 18px",
      backgroundColor: "#2563EB",
      color: "#fff",
      borderRadius: 6,
      textDecoration: "none",
      fontWeight: "bold",
    }}
  >
    {({ loading }) => (loading ? "Generating PDF..." : "Download Resume")}
  </PDFDownloadLink>
);

export default ResumePDF;
