import styled from "styled-components";
import DashboardBox from "./DashboardBox";
import useBookings from "../bookings/useBookings";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
  const { count } = useBookings();
  return (
    <StyledDashboardLayout>
      <DashboardBox count={count} />
      <DashboardBox />
      <DashboardBox />
      <DashboardBox />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
