import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { ScrollArea } from '../components/ui/scroll-area';
import {
  Bot,
  Send,
  Pill,
  Activity,
  AlertCircle,
  TrendingUp
} from 'lucide-react';

export function AIAssistant() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const userData = JSON.parse(localStorage.getItem('vitatrust_user') || '{}');
  const userName = userData.name?.split(' ')[0] || 'there';

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: `Hello ${userName}! I'm your AI Care Assistant. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsTyping(true);

    // Demo typing simulation
    setTimeout(() => {
      const response = {
        id: messages.length + 2,
        type: 'assistant',
        content:
          "I'm processing your request. This is a demo response. In a real version, I would provide personalized health insights based on your data.",
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] px-6 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1a818b]">
          AI Care Assistant
        </h1>
        <p className="text-[#4b5563] text-base lg:text-lg">
          Your personalized health companion
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Adherence Score
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-[#25b187]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0%</div>
            <p className="text-xs text-[#6b7280] mt-1">No data yet</p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Active Reminders
            </CardTitle>
            <Pill className="w-5 h-5 text-[#1a818b]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No reminders set</p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Health Insights
            </CardTitle>
            <Activity className="w-5 h-5 text-[#25b187]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">No insights yet</p>
          </CardContent>
        </Card>

        <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md hover:shadow-lg transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#374151]">
              Risk Alerts
            </CardTitle>
            <AlertCircle className="w-5 h-5 text-[#eab308]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#111827]">0</div>
            <p className="text-xs text-[#6b7280] mt-1">All clear</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="text-[#111827]">Chat with AI Assistant</CardTitle>
              <CardDescription className="text-[#6b7280]">
                Ask health-related questions or get insights
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.type === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                          message.type === 'user'
                            ? 'bg-[#25b187] text-white'
                            : 'bg-[#f3f4f6] text-[#111827]'
                        }`}
                      >
                        {message.type === 'assistant' && (
                          <div className="flex items-center gap-2 mb-2">
                            <Bot className="w-4 h-4" />
                            <span className="text-xs font-medium">AI Assistant</span>
                          </div>
                        )}
                        <p className="text-sm leading-relaxed whitespace-pre-line">
                          {message.content}
                        </p>
                        <p
                          className={`text-xs mt-2 ${
                            message.type === 'user'
                              ? 'text-white/80'
                              : 'text-[#6b7280]'
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-[#f3f4f6] text-[#111827] rounded-2xl p-4 shadow-sm">
                        <div className="flex items-center gap-2">
                          <Bot className="w-4 h-4" />
                          <div className="flex gap-1">
                            <div
                              className="w-2 h-2 bg-[#111827] rounded-full animate-bounce"
                              style={{ animationDelay: '0ms' }}
                            />
                            <div
                              className="w-2 h-2 bg-[#111827] rounded-full animate-bounce"
                              style={{ animationDelay: '150ms' }}
                            />
                            <div
                              className="w-2 h-2 bg-[#111827] rounded-full animate-bounce"
                              style={{ animationDelay: '300ms' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="flex gap-2 mt-4">
                <Input
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="rounded-xl border-[#d1d5db] focus:border-[#25b187]"
                />
                <Button
                  onClick={handleSend}
                  className="bg-[#25b187] text-white hover:bg-[#1d8f6f] rounded-xl"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md">
            <CardHeader>
              <CardTitle className="text-[#111827]">Today's Reminders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Pill className="w-12 h-12 text-[#9ca3af] mx-auto mb-3" />
                <p className="text-sm text-[#6b7280] mb-2">No reminders set</p>
                <p className="text-xs text-[#9ca3af] mb-4">
                  Set medication reminders to stay on track
                </p>
                <Button
                  size="sm"
                  className="bg-[#25b187] text-white hover:bg-[#1d8f6f] rounded-lg"
                >
                  Add Medication
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-[#e5e7eb] rounded-2xl shadow-md">
            <CardHeader>
              <CardTitle className="text-[#111827]">Health Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-[#9ca3af] mx-auto mb-3" />
                <p className="text-sm text-[#6b7280] mb-2">No insights yet</p>
                <p className="text-xs text-[#9ca3af]">
                  AI insights will appear as your data grows
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#25b187] to-[#1a818b] text-white border-0 rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-white text-[#1a818b] hover:bg-white/90 rounded-lg">
                Log Symptoms
              </Button>
              <Button className="w-full bg-white/10 text-white border border-white/20 hover:bg-white/20 rounded-lg">
                View Health Trends
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
