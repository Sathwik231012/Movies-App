import {Navigate, Outlet} from 'react-router'
import Cookies from 'js-cookie'

export default function ProtectedRoute() {
  return Cookies.get('jwt_token') ? <Outlet /> : <Navigate to="/login" replace />
}
