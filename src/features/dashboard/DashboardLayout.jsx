import styled from "styled-components";
import DashboardBox from "./DashboardBox";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
  return (
    <StyledDashboardLayout>
      <DashboardBox />
      <DashboardBox />
      <DashboardBox />
      <DashboardBox />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
