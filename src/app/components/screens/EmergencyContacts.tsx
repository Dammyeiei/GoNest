import { useState } from "react";
import { ArrowLeft, Plus, Phone, Trash2, Edit2, User, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";

interface Contact {
  id: number;
  name: string;
  phone: string;
  relationship: string;
}

export function EmergencyContacts() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 1,
      name: "แม่",
      phone: "081-234-5678",
      relationship: "ครอบครัว",
    },
    {
      id: 2,
      name: "พี่ชาย",
      phone: "089-876-5432",
      relationship: "ครอบครัว",
    },
  ]);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relationship: "ครอบครัว",
  });

  const relationships = ["ครอบครัว", "เพื่อน", "คู่สมรส", "เพื่อนร่วมงาน", "อื่นๆ"];

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const handleDelete = (id: number) => {
    if (confirm("ต้องการลบผู้ติดต่อนี้?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormData({
      name: contact.name,
      phone: contact.phone,
      relationship: contact.relationship,
    });
    setShowAddDialog(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    if (editingContact) {
      // Update existing
      setContacts(
        contacts.map((c) =>
          c.id === editingContact.id
            ? { ...c, ...formData }
            : c
        )
      );
    } else {
      // Add new
      const newContact: Contact = {
        id: Date.now(),
        ...formData,
      };
      setContacts([...contacts, newContact]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: "", phone: "", relationship: "ครอบครัว" });
    setShowAddDialog(false);
    setEditingContact(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white px-6 pt-12 pb-8 rounded-b-3xl shadow-2xl">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">ผู้ติดต่อฉุกเฉิน</h1>
        </div>
        <p className="text-white/90 text-sm">
          เพิ่มผู้ติดต่อสำหรับกรณีฉุกเฉิน
        </p>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-blue-800 font-semibold text-sm mb-1">
                ผู้ติดต่อของคุณจะถูกเก็บไว้อย่างปลอดภัย
              </p>
              <p className="text-blue-700 text-xs leading-relaxed">
                เราจะติดต่อบุคคลเหล่านี้เฉพาะกรณีฉุกเฉินหรือเมื่อคุณใช้ฟีเจอร์ SOS
              </p>
            </div>
          </div>
        </div>

        {/* Contacts List */}
        {contacts.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-md border border-gray-100">
            <User size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600 mb-1">ยังไม่มีผู้ติดต่อฉุกเฉิน</p>
            <p className="text-gray-400 text-sm">เพิ่มผู้ติดต่อเพื่อความปลอดภัยของคุณ</p>
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {contact.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 mb-0.5">
                        {contact.name}
                      </p>
                      <p className="text-sm text-gray-600">{contact.phone}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">
                        {contact.relationship}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCall(contact.phone)}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-md transition-all"
                  >
                    <Phone size={18} />
                    โทร
                  </button>
                  <button
                    onClick={() => handleEdit(contact)}
                    className="px-4 bg-gray-100 text-gray-700 py-2.5 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="px-4 bg-red-100 text-red-600 py-2.5 rounded-xl hover:bg-red-200 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Button */}
        <button
          onClick={() => {
            setEditingContact(null);
            setFormData({ name: "", phone: "", relationship: "ครอบครัว" });
            setShowAddDialog(true);
          }}
          className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <Plus size={24} />
          เพิ่มผู้ติดต่อฉุกเฉิน
        </button>
      </div>

      {/* Add/Edit Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-5 rounded-t-3xl">
              <h3 className="text-xl font-bold">
                {editingContact ? "แก้ไขผู้ติดต่อ" : "เพิ่มผู้ติดต่อฉุกเฉิน"}
              </h3>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  ชื่อ-นามสกุล
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="เช่น แม่, พ่อ, พี่ชาย"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  เบอร์โทรศัพท์
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="0XX-XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  ความสัมพันธ์
                </label>
                <select
                  value={formData.relationship}
                  onChange={(e) =>
                    setFormData({ ...formData, relationship: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {relationships.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={resetForm}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  บันทึก
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
