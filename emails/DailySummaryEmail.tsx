import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

interface DailySummaryEmailProps {
  profileHandle: string;
  posts: Array<{
    caption?: string;
    permalink?: string;
    engagement: number;
    isViral: boolean;
  }>;
}

export default function DailySummaryEmail({ profileHandle, posts }: DailySummaryEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Resumo diário do Instagram - @{profileHandle}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Resumo Diário - @{profileHandle}</Heading>
          <Text style={text}>Aqui está o resumo dos posts das últimas 24 horas:</Text>
          <Section>
            {posts.map((post, index) => (
              <Section key={index} style={postSection}>
                <Text style={postText}>
                  {post.isViral && "🔥 VIRAL! "}
                  {post.caption?.substring(0, 100)}...
                </Text>
                <Text style={engagementText}>Engajamento: {post.engagement}</Text>
              </Section>
            ))}
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0",
  padding: "0",
  textAlign: "center" as const,
};

const text = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px",
  textAlign: "left" as const,
};

const postSection = {
  padding: "16px",
  borderBottom: "1px solid #eee",
};

const postText = {
  color: "#333",
  fontSize: "14px",
  margin: "0 0 8px 0",
};

const engagementText = {
  color: "#666",
  fontSize: "12px",
  margin: "0",
};
