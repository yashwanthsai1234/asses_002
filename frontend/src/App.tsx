import {BrowserRouter, Route, Routes, Navigate} from 'react-router-dom'
import { AuthProvider } from './contexts'
import { Login, Signup, SurveyList, SurveyForm, ResponseList } from './components'
import './App.css'

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/surveys" element={<SurveyList />} />
          <Route path="/survey/:id" element={<SurveyForm />} />
          <Route path="/responses" element={<ResponseList />} />
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
