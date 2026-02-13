import { Lead } from "@/types/lead";

/**
 * Service to integrate real-world datasets from Kaggle or other sources
 * This can be used to import CRM data, customer data, or lead data
 */

export interface KaggleDataset {
  // Original lead fields
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  website?: string;
  location?: string;
  industry?: string;
  company_size?: string;
  job_title?: string;
  revenue?: number;
  employees?: number;
  // Product fields for Amazon, Flipkart, etc.
  product_name?: string;
  price?: number;
  rating?: number;
  category?: string;
  brand?: string;
  description?: string;
  reviews_count?: number;
  availability?: string;
  [key: string]: string | number | boolean | undefined;
}

/**
 * Maps various dataset formats to our Lead type
 */
export function mapDatasetToLead(
  data: KaggleDataset,
  index: number,
): Omit<Lead, "id" | "createdAt" | "updatedAt"> {
  // Generate random engagement metrics since datasets typically don't include this
  const generateEngagement = () => ({
    emailOpens: Math.floor(Math.random() * 20),
    linkClicks: Math.floor(Math.random() * 15),
    pageViews: Math.floor(Math.random() * 50) + 5,
    formSubmissions: Math.floor(Math.random() * 3),
    lastActive: new Date(
      Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    sessionDuration: Math.floor(Math.random() * 600) + 30,
  });

  const generateInteractions = () => {
    const types: Array<
      | "email_open"
      | "link_click"
      | "form_submit"
      | "page_view"
      | "download"
      | "demo_request"
    > = [
      "email_open",
      "link_click",
      "form_submit",
      "page_view",
      "download",
      "demo_request",
    ];
    const count = Math.floor(Math.random() * 8) + 2;
    const interactions = [];

    for (let i = 0; i < count; i++) {
      interactions.push({
        type: types[Math.floor(Math.random() * types.length)],
        timestamp: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        details: `Interaction ${i + 1}`,
      });
    }

    return interactions.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  };

  // Handle product data vs lead data
  let name: string;
  let email: string;
  let company: string;
  let phone: string;
  let industry: string;
  let jobTitle: string;
  let companySize: string;
  let location: string;
  let revenue: number | undefined;
  let initialScore: number;

  if (data.product_name) {
    // Generate lead from product data (potential buyer/reseller)
    const productName = data.product_name;
    const brand = data.brand || "Unknown Brand";
    const category = data.category || "General";

    // Generate fictional buyer company
    const buyerTypes = [
      "Retail",
      "Distribution",
      "E-commerce",
      "Wholesale",
      "Reseller",
    ];
    const buyerType = buyerTypes[Math.floor(Math.random() * buyerTypes.length)];
    company = `${brand} ${buyerType} Solutions`;

    // Generate contact person
    const firstNames = [
      "Alex",
      "Jordan",
      "Taylor",
      "Morgan",
      "Casey",
      "Riley",
      "Avery",
    ];
    const lastNames = [
      "Smith",
      "Johnson",
      "Williams",
      "Brown",
      "Jones",
      "Garcia",
      "Miller",
    ];
    name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;

    email = `${name.toLowerCase().replace(" ", ".")}@${company.toLowerCase().replace(/\s/g, "")}.com`;
    phone = `+1 ${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    industry = category;
    jobTitle = [
      "Procurement Manager",
      "Buyer",
      "Purchasing Director",
      "Supply Chain Manager",
    ][Math.floor(Math.random() * 4)];
    companySize = ["51-200", "201-500", "500+"][Math.floor(Math.random() * 3)];
    location = [
      "New York, NY",
      "Los Angeles, CA",
      "Chicago, IL",
      "Houston, TX",
      "Phoenix, AZ",
    ][Math.floor(Math.random() * 5)];
    revenue = Math.floor(Math.random() * 50000000) + 1000000; // 1M to 51M

    // Higher score for premium products
    let initialScore = Math.floor(Math.random() * 40) + 40; // Base 40-80
    if (data.price && data.price > 1000) initialScore += 15;
    if (data.rating && data.rating > 4.5) initialScore += 10;
    if (data.reviews_count && data.reviews_count > 1000) initialScore += 5;
    initialScore = Math.min(100, initialScore);
  } else {
    // Original lead data processing
    name = data.name || data.contact_name || data.full_name || `Lead ${index}`;
    email = data.email || data.contact_email || `lead${index}@example.com`;
    company =
      data.company ||
      data.company_name ||
      data.organization ||
      "Unknown Company";
    phone =
      data.phone ||
      data.contact_phone ||
      data.telephone ||
      `+1 ${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    industry = data.industry || data.sector || "Technology";
    jobTitle = data.job_title || data.title || data.position || "Manager";
    location = data.location || data.city || data.address || "Unknown";

    // Parse company size
    if (data.company_size) {
      companySize = data.company_size;
    } else if (data.employees) {
      const emp = parseInt(String(data.employees));
      if (emp <= 10) companySize = "1-10";
      else if (emp <= 50) companySize = "11-50";
      else if (emp <= 200) companySize = "51-200";
      else if (emp <= 500) companySize = "201-500";
      else companySize = "500+";
    } else {
      companySize = ["1-10", "11-50", "51-200", "201-500", "500+"][
        Math.floor(Math.random() * 5)
      ];
    }

    revenue = data.revenue;

    // Calculate initial score based on available data
    let initialScore = Math.floor(Math.random() * 40) + 30; // Base 30-70
    if (revenue && parseInt(String(revenue)) > 1000000) initialScore += 10;
    if (companySize === "500+") initialScore += 10;
    initialScore = Math.min(100, initialScore);
  }

  const statuses: (
    | "new"
    | "contacted"
    | "qualified"
    | "converted"
    | "archived"
  )[] = ["new", "contacted", "qualified", "converted", "archived"];

  return {
    name,
    email,
    phone,
    company,
    website:
      data.website ||
      `https://www.${company.toLowerCase().replace(/\s/g, "")}.com`,
    demographics: {
      age: data.age || Math.floor(Math.random() * 30) + 25,
      gender: data.gender || (Math.random() > 0.5 ? "Male" : "Female"),
      location: data.location || data.city || data.address || "Unknown",
      industry: data.industry || data.sector || "Technology",
      companySize,
      jobTitle: data.job_title || data.title || data.position || "Manager",
    },
    interactions: generateInteractions(),
    engagement: generateEngagement(),
    status:
      data.status || statuses[Math.floor(Math.random() * statuses.length)],
    score: data.score || initialScore,
    insights: data.insights || [
      "Initial lead from data import",
      "Requires further qualification",
      "Contact information verified",
    ],
    suggestions: data.suggestions || [
      "Schedule initial contact call",
      "Send introductory email",
      "Research company background",
    ],
    source: data.source || "Data Import",
    scoredAt: data.scoredAt || undefined,
  };
}

/**
 * Parse CSV data
 */
export function parseCSV(csvText: string): KaggleDataset[] {
  const lines = csvText.trim().split("\n");
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  const data: KaggleDataset[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((v) => v.trim().replace(/"/g, ""));
    const row: KaggleDataset = { name: "" };

    headers.forEach((header, index) => {
      row[header] = values[index] || "";
    });

    data.push(row);
  }

  return data;
}

/**
 * Parse JSON data
 */
export function parseJSON(jsonText: string): KaggleDataset[] {
  try {
    const parsed = JSON.parse(jsonText);
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch (error) {
    console.error("Error parsing JSON:", error);
    return [];
  }
}

/**
 * Sample Kaggle-like datasets for testing
 * These represent common CRM/Lead data structures
 */
export const sampleDatasets = {
  crm_leads: [
    {
      name: "John Smith",
      email: "john.smith@techcorp.com",
      company: "TechCorp Inc",
      phone: "+1 (555) 123-4567",
      job_title: "CTO",
      industry: "Technology",
      company_size: "201-500",
      location: "San Francisco, CA",
      revenue: 5000000,
    },
    {
      name: "Sarah Johnson",
      email: "sarah.j@innovatetech.com",
      company: "InnovateTech",
      phone: "+1 (555) 234-5678",
      job_title: "VP of Marketing",
      industry: "Technology",
      company_size: "51-200",
      location: "Austin, TX",
      revenue: 2000000,
    },
    {
      name: "Michael Chen",
      email: "m.chen@healthcare-plus.com",
      company: "Healthcare Plus",
      phone: "+1 (555) 345-6789",
      job_title: "Director of Operations",
      industry: "Healthcare",
      company_size: "500+",
      location: "New York, NY",
      revenue: 10000000,
    },
    {
      name: "Emily Rodriguez",
      email: "emily.r@financegroup.com",
      company: "Finance Group LLC",
      phone: "+1 (555) 456-7890",
      job_title: "CEO",
      industry: "Finance",
      company_size: "11-50",
      location: "Chicago, IL",
      revenue: 1500000,
    },
    {
      name: "David Park",
      email: "dpark@manufacturing-co.com",
      company: "Manufacturing Co",
      phone: "+1 (555) 567-8901",
      job_title: "Plant Manager",
      industry: "Manufacturing",
      company_size: "201-500",
      location: "Detroit, MI",
      revenue: 8000000,
    },
  ],
  amazon_products: [
    {
      product_name: "Apple iPhone 15 Pro Max",
      price: 1199.99,
      rating: 4.5,
      category: "Electronics",
      brand: "Apple",
      description: "Latest iPhone with advanced camera and performance",
      reviews_count: 1250,
      availability: "In Stock",
    },
    {
      product_name: "Samsung Galaxy S24 Ultra",
      price: 1099.99,
      rating: 4.3,
      category: "Electronics",
      brand: "Samsung",
      description: "Premium Android smartphone with S Pen",
      reviews_count: 890,
      availability: "In Stock",
    },
    {
      product_name: "Sony WH-1000XM5 Headphones",
      price: 349.99,
      rating: 4.7,
      category: "Electronics",
      brand: "Sony",
      description: "Industry-leading noise canceling wireless headphones",
      reviews_count: 2100,
      availability: "In Stock",
    },
    {
      product_name: "MacBook Pro 16-inch M3",
      price: 2499.99,
      rating: 4.6,
      category: "Computers",
      brand: "Apple",
      description: "Powerful laptop for professionals",
      reviews_count: 567,
      availability: "In Stock",
    },
    {
      product_name: "Nintendo Switch OLED",
      price: 349.99,
      rating: 4.4,
      category: "Gaming",
      brand: "Nintendo",
      description: "Handheld gaming console with OLED display",
      reviews_count: 3200,
      availability: "In Stock",
    },
  ],
  flipkart_products: [
    {
      product_name: "OnePlus 12",
      price: 699.99,
      rating: 4.2,
      category: "Electronics",
      brand: "OnePlus",
      description: "Flagship smartphone with Hasselblad camera",
      reviews_count: 1450,
      availability: "In Stock",
    },
    {
      product_name: "Dell XPS 13 Laptop",
      price: 1299.99,
      rating: 4.4,
      category: "Computers",
      brand: "Dell",
      description: "Ultra-portable laptop with InfinityEdge display",
      reviews_count: 890,
      availability: "In Stock",
    },
    {
      product_name: "boAt Rockerz 550",
      price: 49.99,
      rating: 4.1,
      category: "Electronics",
      brand: "boAt",
      description: "Wireless over-ear headphones with 20hr battery",
      reviews_count: 5200,
      availability: "In Stock",
    },
    {
      product_name: 'Samsung 55" 4K Smart TV',
      price: 799.99,
      rating: 4.3,
      category: "Electronics",
      brand: "Samsung",
      description: "Crystal clear 4K UHD display with smart features",
      reviews_count: 1200,
      availability: "In Stock",
    },
    {
      product_name: "Realme GT 5 Pro",
      price: 599.99,
      rating: 4.0,
      category: "Electronics",
      brand: "Realme",
      description: "Gaming smartphone with Snapdragon 8 Gen 3",
      reviews_count: 780,
      availability: "In Stock",
    },
  ],
};

/**
 * Fetch dataset from Kaggle (simulated for demo)
 * In production, this would use Kaggle API or direct CSV download
 */
export async function fetchKaggleDataset(
  datasetName: string,
): Promise<KaggleDataset[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (datasetName === "amazon_products") {
    return sampleDatasets.amazon_products;
  } else if (datasetName === "flipkart_products") {
    return sampleDatasets.flipkart_products;
  } else if (datasetName === "crm_leads") {
    return sampleDatasets.crm_leads;
  } else {
    throw new Error(`Dataset ${datasetName} not found`);
  }
}

/**
 * Import dataset and convert to leads
 */
export function importDataset(
  dataset: KaggleDataset[],
): Omit<Lead, "id" | "createdAt" | "updatedAt">[] {
  return dataset.map((data, index) => mapDatasetToLead(data, index));
}
