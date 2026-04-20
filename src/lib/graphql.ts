import { gql } from "@apollo/client";

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        name
        role
      }
    }
  }
`;

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      category
      quantity
      price
      unit
      status
      updatedAt
    }
  }
`;

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      category
      quantity
      price
      unit
      status
      description
      updatedAt
    }
  }
`;

export const ADD_PRODUCT = gql`
  mutation AddProduct($input: ProductInput!) {
    addProduct(input: $input) {
      id
      name
      category
      quantity
      price
      unit
      status
    }
  }
`;

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $input: ProductInput!) {
    updateProduct(id: $id, input: $input) {
      id
      name
      category
      quantity
      price
      unit
      status
    }
  }
`;

export const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    dashboardStats {
      totalProducts
      totalRevenue
      userSubscribers
      userUnsubscribed
      allTraffic
      storeTraffic
      trendPercent
      monthlyEarnings {
        month
        total
        store
      }
      trafficData {
        day
        allTraffic
        yourStore
        userSubscriber
        userUnsubscribed
      }
      storePerformance {
        label
        value
        max
      }
    }
  }
`;
