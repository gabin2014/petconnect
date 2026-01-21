
import React, { useState, useEffect } from 'react';
import { PageType, Pet, Conversation } from './types';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import PetDetail from './pages/PetDetail';
import AdoptionForm from './pages/AdoptionForm';
import MessageCenter from './pages/MessageCenter';
import ChatView from './pages/ChatView';
import Profile from './pages/Profile';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(PageType.SPLASH);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  const navigateTo = (page: PageType, data?: any) => {
    if (page === PageType.PET_DETAIL) setSelectedPet(data);
    if (page === PageType.CHAT) setSelectedConversation(data);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case PageType.SPLASH:
        return <Splash onNext={() => navigateTo(PageType.LOGIN)} onLogin={() => navigateTo(PageType.LOGIN)} />;
      case PageType.LOGIN:
        return <Login onLogin={() => navigateTo(PageType.HOME)} />;
      case PageType.HOME:
        return <Home
          onSelectPet={(pet) => navigateTo(PageType.PET_DETAIL, pet)}
          onNav={(page) => navigateTo(page)}
        />;
      case PageType.PET_DETAIL:
        return <PetDetail
          pet={selectedPet!}
          onBack={() => navigateTo(PageType.HOME)}
          onApply={() => navigateTo(PageType.ADOPTION_FORM)}
          onNav={(page) => navigateTo(page)}
        />;
      case PageType.ADOPTION_FORM:
        return <AdoptionForm
          petId={selectedPet?.id}
          onBack={() => navigateTo(PageType.PET_DETAIL, selectedPet)}
          onNav={(page) => navigateTo(page)}
        />;
      case PageType.MESSAGE_CENTER:
        return <MessageCenter
          onSelectConversation={(conv) => navigateTo(PageType.CHAT, conv)}
          onNav={(page) => navigateTo(page)}
        />;
      case PageType.CHAT:
        return <ChatView
          conversation={selectedConversation!}
          onBack={() => navigateTo(PageType.MESSAGE_CENTER)}
        />;
      case PageType.PROFILE:
        return <Profile
          onNav={(page) => navigateTo(page)}
        />;
      default:
        return <Splash onNext={() => navigateTo(PageType.LOGIN)} onLogin={() => navigateTo(PageType.LOGIN)} />;
    }
  };

  return (
    <div className="max-w-[480px] mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-xl overflow-x-hidden relative">
      {renderPage()}
    </div>
  );
};

export default App;
