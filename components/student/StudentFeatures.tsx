import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { Button } from '../ui/Button';
import { ArrowLeft, Award, Printer, ClipboardList, CheckCircle, Clock, Bell, Trash2, MessageCircle, Send, User, Download, Calendar } from 'lucide-react';

interface FeatureScreenProps {
  user: UserProfile;
  onBack: () => void;
}

// --- 1. CERTIFICATES SCREEN ---
export const CertificatesScreen: React.FC<FeatureScreenProps> = ({ user, onBack }) => {
  const handlePrint = () => window.print();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen bg-slate-50">
      <div className="flex items-center justify-between mb-8 print:hidden">
        <Button variant="secondary" onClick={onBack} ageGroup={user.ageGroup}>
          <ArrowLeft size={20} className="mr-2" /> Voltar
        </Button>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
           <Award className="text-amber-500" /> Meus Certificados
        </h1>
        <div className="w-10" />
      </div>

      <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 relative overflow-hidden print:shadow-none print:border-none">
         <div className="border-4 border-double border-amber-400 p-2 rounded-lg h-full">
            <div className="border-2 border-amber-200 p-8 rounded-lg text-center h-full bg-orange-50/30">
               
               <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 border-4 border-amber-200">
                     <Award size={48} />
                  </div>
               </div>
               
               <h1 className="text-4xl font-serif text-slate-800 mb-2 uppercase tracking-widest font-bold">Certificado</h1>
               <p className="text-amber-600 font-serif italic text-lg mb-8">de Reconhecimento e Honra</p>

               <p className="text-lg text-slate-600 mb-2">Certificamos que o estudante</p>
               <h2 className="text-3xl font-bold text-indigo-700 mb-2 border-b-2 border-indigo-100 inline-block px-8 pb-1">{user.name}</h2>
               <p className="text-lg text-slate-600 mb-8">
                  concluiu com êxito o <strong>Ciclo Inicial</strong> na plataforma EDUC.
               </p>

               <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mb-12">
                  <div className="text-center">
                     <p className="font-bold text-2xl text-slate-800">{user.level}</p>
                     <p className="text-xs uppercase text-slate-500 tracking-wider">Nível Alcançado</p>
                  </div>
                  <div className="text-center border-x border-slate-200">
                     <p className="font-bold text-2xl text-slate-800">{user.xp}</p>
                     <p className="text-xs uppercase text-slate-500 tracking-wider">XP Total</p>
                  </div>
                  <div className="text-center">
                     <p className="font-bold text-2xl text-slate-800">{new Date().getFullYear()}</p>
                     <p className="text-xs uppercase text-slate-500 tracking-wider">Ano Letivo</p>
                  </div>
               </div>

               <div className="flex justify-between items-end mt-12 px-12">
                  <div className="text-center">
                     <div className="w-40 border-b border-slate-400 mb-2"></div>
                     <p className="text-xs text-slate-400 uppercase">Coordenação Pedagógica</p>
                  </div>
                  <div className="text-center">
                     <div className="w-20 h-20 opacity-20">
                        {/* Seal Placeholder */}
                        <Award size={80} className="text-indigo-900" />
                     </div>
                  </div>
                  <div className="text-center">
                     <p className="font-mono text-xs text-slate-400 mb-2">{new Date().toLocaleDateString()}</p>
                     <p className="text-xs text-slate-400 uppercase">Data de Emissão</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
      
      <div className="flex justify-center mt-8 print:hidden">
         <Button onClick={handlePrint} variant="primary" ageGroup={user.ageGroup} icon={<Printer size={20} />}>
            Imprimir Certificado
         </Button>
      </div>
    </div>
  );
};

// --- 2. TASKS SCREEN ---
export const TasksScreen: React.FC<FeatureScreenProps> = ({ user, onBack }) => {
   // Mock Tasks
   const tasks = [
      { id: 1, title: 'Leitura: Capítulo 3 do Livro Digital', subject: 'Português', due: 'Hoje', status: 'pending' },
      { id: 2, title: 'Resolver 5 desafios de Fração', subject: 'Matemática', due: 'Amanhã', status: 'pending' },
      { id: 3, title: 'Projeto: Desenhar um mapa do bairro', subject: 'Geografia', due: '12/11', status: 'done' },
   ];

   return (
      <div className="container mx-auto px-4 py-8 max-w-2xl min-h-screen">
         <div className="flex items-center justify-between mb-8">
            <Button variant="secondary" onClick={onBack} ageGroup={user.ageGroup}>
               <ArrowLeft size={20} className="mr-2" /> Voltar
            </Button>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
               <ClipboardList className="text-blue-600" /> Tarefas da Turma
            </h1>
            <div className="w-10" />
         </div>

         <div className="space-y-4">
            {tasks.map((task) => (
               <div key={task.id} className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                  task.status === 'done' 
                     ? 'bg-slate-50 border-slate-200 opacity-60' 
                     : 'bg-white border-blue-100 shadow-sm hover:border-blue-300'
               }`}>
                  <div className="flex items-start gap-3">
                     <div className={`mt-1 p-1 rounded-full ${task.status === 'done' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-300'}`}>
                        <CheckCircle size={20} />
                     </div>
                     <div>
                        <h3 className={`font-bold text-lg ${task.status === 'done' ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                           {task.title}
                        </h3>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                           <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs font-bold uppercase">{task.subject}</span>
                           <span className="flex items-center gap-1 text-xs"><Clock size={12}/> Para: {task.due}</span>
                        </p>
                     </div>
                  </div>
                  {task.status === 'pending' && (
                     <Button variant="primary" ageGroup={user.ageGroup} className="!text-xs !px-4 !py-2">
                        Iniciar
                     </Button>
                  )}
               </div>
            ))}
         </div>
      </div>
   );
};

// --- 3. NOTIFICATIONS SCREEN ---
export const NotificationsScreen: React.FC<FeatureScreenProps> = ({ user, onBack }) => {
   const notifications = [
      { id: 1, type: 'teacher', msg: 'Professora Ana: Lembrem-se de trazer o material de artes amanhã!', time: '10:30' },
      { id: 2, type: 'system', msg: 'Você ganhou a medalha "Explorador Curioso"!', time: 'Ontem' },
      { id: 3, type: 'system', msg: 'Novo desafio de Matemática disponível.', time: 'Ontem' },
   ];

   return (
      <div className="container mx-auto px-4 py-8 max-w-2xl min-h-screen">
         <div className="flex items-center justify-between mb-8">
            <Button variant="secondary" onClick={onBack} ageGroup={user.ageGroup}>
               <ArrowLeft size={20} className="mr-2" /> Voltar
            </Button>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
               <Bell className="text-red-500" /> Notificações
            </h1>
            <div className="w-10" />
         </div>

         <div className="space-y-4">
            {notifications.map((notif) => (
               <div key={notif.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4 hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                     notif.type === 'teacher' ? 'bg-purple-100 text-purple-600' : 'bg-yellow-100 text-yellow-600'
                  }`}>
                     {notif.type === 'teacher' ? <User size={20} /> : <Award size={20} />}
                  </div>
                  <div className="flex-1">
                     <p className="text-slate-800 font-medium">{notif.msg}</p>
                     <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                  </div>
                  <button className="text-slate-300 hover:text-red-400">
                     <Trash2 size={16} />
                  </button>
               </div>
            ))}
         </div>
      </div>
   );
};

// --- 4. MESSAGES SCREEN ---
export const MessagesScreen: React.FC<FeatureScreenProps> = ({ user, onBack }) => {
   const [input, setInput] = useState('');
   const [messages, setMessages] = useState([
      { id: 1, sender: 'teacher', text: 'Olá turma! Como estão indo nos desafios de hoje?', time: '09:00' },
      { id: 2, sender: 'me', text: 'Oi Pro! Estou com dúvida na missão da floresta.', time: '09:05' },
      { id: 3, sender: 'teacher', text: 'Pode falar, qual parte você não entendeu?', time: '09:06' },
   ]);

   const handleSend = (e: React.FormEvent) => {
      e.preventDefault();
      if (input.trim()) {
         setMessages([...messages, { id: Date.now(), sender: 'me', text: input, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
         setInput('');
         // Simulate teacher typing (Optional logic)
      }
   };

   return (
      <div className="container mx-auto px-4 py-8 max-w-2xl h-screen flex flex-col">
         {/* Header */}
         <div className="flex items-center justify-between mb-4 shrink-0">
            <Button variant="secondary" onClick={onBack} ageGroup={user.ageGroup}>
               <ArrowLeft size={20} className="mr-2" /> Voltar
            </Button>
            <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
               <MessageCircle className="text-green-600" /> Fale com a Professora
            </h1>
            <div className="w-10" />
         </div>

         {/* Chat Area */}
         <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-slate-50 p-3 border-b border-slate-100 flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center text-purple-600 font-bold">
                  P
               </div>
               <div>
                  <p className="font-bold text-sm text-slate-700">Professora Ana</p>
                  <p className="text-xs text-green-600 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online agora</p>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
               {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[80%] p-3 rounded-2xl text-sm relative ${
                        msg.sender === 'me' 
                           ? 'bg-indigo-500 text-white rounded-tr-none' 
                           : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                     }`}>
                        <p>{msg.text}</p>
                        <span className={`text-[10px] block text-right mt-1 opacity-70`}>{msg.time}</span>
                     </div>
                  </div>
               ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex gap-2">
               <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
               />
               <button 
                  type="submit" 
                  className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-colors flex items-center justify-center w-10 h-10 shadow-md"
               >
                  <Send size={18} className="ml-0.5" />
               </button>
            </form>
         </div>
         <p className="text-center text-xs text-slate-400 mt-2">
            * Mensagens são monitoradas pela coordenação para sua segurança.
         </p>
      </div>
   );
};
