import { NextRequest, NextResponse } from 'next/server';

interface Symptom { name: string; severity: string }

interface TriageInput {
  description: string;
  symptoms: Symptom[];
  duration: string;
  preExistingConditions: string[];
  medications: string;
  recentTravel: boolean;
}

interface TriageResult {
  urgency_level: 'Emergency' | 'See Doctor Soon' | 'Monitor at Home' | 'Self-Care';
  urgency_reason: string;
  possible_conditions: { name: string; likelihood: 'High' | 'Medium' | 'Low'; explanation: string }[];
  recommended_actions: string[];
  warning_signs: string[];
  self_care_tips: string[];
  disclaimer: string;
}

function getMockResult(input: TriageInput): TriageResult {
  const desc = input.description.toLowerCase();
  const hasChestPain = input.symptoms.some(s => s.name === 'Chest pain') || desc.includes('chest');
  const hasFever = input.symptoms.some(s => s.name === 'Fever') || desc.includes('fever');
  const hasHeadache = input.symptoms.some(s => s.name === 'Headache') || desc.includes('headache');
  const hasCough = input.symptoms.some(s => s.name === 'Cough') || desc.includes('cough');
  const hasDizziness = input.symptoms.some(s => s.name === 'Dizziness') || desc.includes('dizz');
  const hasSevere = input.symptoms.some(s => s.severity === 'severe');
  const isLongDuration = input.duration === 'aweek' || input.duration === 'overamonth';

  if (hasChestPain && hasDizziness) {
    return {
      urgency_level: 'Emergency',
      urgency_reason: 'Chest pain combined with dizziness can be signs of a cardiac event. These symptoms together require immediate emergency assessment , do not wait.',
      possible_conditions: [
        { name: 'Acute Coronary Syndrome', likelihood: 'High', explanation: 'Chest pain with dizziness is a classic presentation of reduced blood flow to the heart and needs urgent evaluation.' },
        { name: 'Cardiac Arrhythmia', likelihood: 'Medium', explanation: 'An irregular heartbeat can cause both chest discomfort and dizziness, especially when occurring together.' },
        { name: 'Pulmonary Embolism', likelihood: 'Low', explanation: 'A blood clot in the lungs can cause chest pain and lightheadedness, particularly after periods of inactivity.' },
      ],
      recommended_actions: [
        'Call 999 or 911 immediately , do not drive yourself.',
        'Sit or lie down and stay as still as possible.',
        'If prescribed, take aspirin (300mg) while waiting for emergency services.',
        'Loosen any tight clothing around your chest and neck.',
      ],
      warning_signs: [
        'Pain spreading to your left arm, jaw, or back',
        'Sudden sweating with no clear cause',
        'Loss of consciousness or near-fainting',
        'Lips or fingernails turning blue',
      ],
      self_care_tips: [
        'Do not exert yourself in any way while waiting for help.',
        'Keep someone with you at all times.',
        'Note the exact time symptoms started to tell paramedics.',
      ],
      disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always seek immediate professional medical care for chest pain symptoms.',
    };
  }

  if (hasChestPain) {
    return {
      urgency_level: 'See Doctor Soon',
      urgency_reason: 'Chest pain should always be assessed by a doctor to rule out cardiac and respiratory causes, even when other symptoms are mild.',
      possible_conditions: [
        { name: 'Anxiety / Panic Attack', likelihood: 'High', explanation: 'Chest tightness, shortness of breath, and a racing heart are classic symptoms of a panic attack, often triggered by stress.' },
        { name: 'Supraventricular Tachycardia (SVT)', likelihood: 'Medium', explanation: 'Episodic racing heartbeat with chest discomfort may indicate an arrhythmia that is treatable with medication.' },
        { name: 'Costochondritis', likelihood: 'Low', explanation: 'Inflammation of the cartilage connecting ribs to the sternum , causes sharp chest pain that worsens with movement or deep breathing.' },
      ],
      recommended_actions: [
        'Book a same-day or urgent GP appointment.',
        'Request an ECG (heart tracing) to rule out arrhythmia.',
        'Avoid caffeine, alcohol, and strenuous exercise until seen.',
        'If symptoms significantly worsen or you feel faint, call emergency services immediately.',
      ],
      warning_signs: [
        'Pain spreading to your arm, jaw, or back',
        'Sudden shortness of breath at rest',
        'Fainting or loss of consciousness',
        'Symptoms lasting more than 20 minutes',
      ],
      self_care_tips: [
        'Practice slow, diaphragmatic breathing to calm the nervous system.',
        'Reduce caffeine intake , it can trigger palpitations.',
        'Keep a symptom diary noting triggers, duration, and severity.',
      ],
      disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional.',
    };
  }

  if (hasFever && hasSevere) {
    return {
      urgency_level: 'See Doctor Soon',
      urgency_reason: 'A high or persistent fever with severe symptoms warrants prompt medical evaluation to identify the underlying cause and prevent complications.',
      possible_conditions: [
        { name: 'Bacterial Infection', likelihood: 'High', explanation: 'Severe fever with rapid onset may indicate a bacterial infection requiring antibiotic treatment.' },
        { name: 'Influenza (Flu)', likelihood: 'Medium', explanation: 'High fever, body aches, and fatigue are hallmark flu symptoms , antiviral medication is most effective when started early.' },
        { name: 'COVID-19', likelihood: 'Medium', explanation: 'Fever with respiratory symptoms remains consistent with COVID-19 infection, particularly in unvaccinated individuals.' },
      ],
      recommended_actions: [
        'Book an urgent GP appointment or visit a walk-in clinic today.',
        'Take paracetamol or ibuprofen to manage fever , follow dosage instructions.',
        'Stay well-hydrated , aim for at least 2 litres of water per day.',
        'Rest at home and avoid contact with vulnerable individuals.',
        'Monitor your temperature every 4 hours and note any changes.',
      ],
      warning_signs: [
        'Temperature rising above 39.5°C (103°F)',
        'Severe headache with neck stiffness and light sensitivity',
        'Difficulty breathing or a persistent dry cough',
        'Confusion, extreme drowsiness, or inability to wake up',
      ],
      self_care_tips: [
        'Use a cool damp cloth on your forehead to help manage fever.',
        'Wear light clothing and keep the room ventilated.',
        'Eat light, easily digestible foods such as soup, toast, and fruit.',
      ],
      disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional.',
    };
  }

  if (hasHeadache && hasFever) {
    return {
      urgency_level: 'See Doctor Soon',
      urgency_reason: 'A headache combined with fever, especially with neck stiffness or light sensitivity, needs prompt assessment to rule out serious conditions like meningitis.',
      possible_conditions: [
        { name: 'Viral Meningitis', likelihood: 'Medium', explanation: 'Headache with fever and neck stiffness can indicate inflammation of the membranes around the brain. Most viral cases resolve on their own but need monitoring.' },
        { name: 'Sinusitis', likelihood: 'High', explanation: 'Infection of the sinus cavities causes pressure headaches, fever, and facial pain , most commonly following a cold.' },
        { name: 'Influenza', likelihood: 'Medium', explanation: 'Flu commonly causes severe headache alongside high fever, fatigue, and body aches.' },
      ],
      recommended_actions: [
        'See a GP or urgent care doctor today , especially if you have neck stiffness.',
        'Take paracetamol for pain and fever management.',
        'Rest in a quiet, darkened room if light sensitivity is present.',
        'Stay well hydrated.',
      ],
      warning_signs: [
        'A non-fading rash (press a glass against it , if it stays visible, call 999)',
        'Stiff neck , difficulty touching chin to chest',
        'Extreme sensitivity to light or sound',
        'Seizures or sudden confusion',
      ],
      self_care_tips: [
        'Sleep in a quiet, dark room.',
        'Apply a cold compress to your forehead.',
        'Avoid screens and bright lights until the headache improves.',
      ],
      disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional.',
    };
  }

  if (hasCough && isLongDuration) {
    return {
      urgency_level: 'See Doctor Soon',
      urgency_reason: 'A persistent cough lasting more than 3 weeks should be investigated by a doctor to identify the underlying cause.',
      possible_conditions: [
        { name: 'Post-Viral Cough', likelihood: 'High', explanation: 'A lingering cough following a respiratory infection is very common and can persist for several weeks as the airway recovers.' },
        { name: 'Asthma', likelihood: 'Medium', explanation: 'Adult-onset asthma can present as a persistent dry cough, particularly at night or after exercise.' },
        { name: 'Gastro-Oesophageal Reflux (GORD)', likelihood: 'Low', explanation: 'Acid reflux can irritate the throat and trigger a chronic cough, often worse after meals or when lying down.' },
      ],
      recommended_actions: [
        'Book a GP appointment for a full respiratory assessment.',
        'Keep a cough diary , note timing, triggers, and any associated symptoms.',
        'Avoid known irritants such as smoke, dust, and strong perfumes.',
        'Stay hydrated and use honey and lemon to soothe the throat.',
      ],
      warning_signs: [
        'Coughing up blood or rust-coloured mucus',
        'Unexplained weight loss alongside the cough',
        'Night sweats or persistent fatigue',
        'Shortness of breath that is getting progressively worse',
      ],
      self_care_tips: [
        'Try steam inhalation twice daily to soothe airways.',
        'Sleep with your head slightly elevated.',
        'Avoid lying down for 2 hours after eating.',
      ],
      disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional.',
    };
  }

  return {
    urgency_level: 'Monitor at Home',
    urgency_reason: 'Your symptoms appear mild and do not indicate an immediate emergency. Rest and self-care are appropriate for now, but monitor for any changes.',
    possible_conditions: [
      { name: 'Viral Upper Respiratory Infection', likelihood: 'High', explanation: 'The most common cause of mild cold and flu symptoms , typically resolves on its own within 7–10 days with rest and fluids.' },
      { name: 'Stress / Fatigue', likelihood: 'Medium', explanation: 'Physical and emotional stress can manifest as headaches, fatigue, and general malaise without an underlying illness.' },
      { name: 'Dehydration', likelihood: 'Low', explanation: 'Insufficient fluid intake can cause headaches, fatigue, and dizziness, particularly in hot weather or after exercise.' },
    ],
    recommended_actions: [
      'Rest at home and prioritise sleep.',
      'Drink at least 2 litres of water throughout the day.',
      'Take paracetamol or ibuprofen if needed for pain or fever.',
      'Monitor your symptoms over the next 24–48 hours.',
      'If symptoms worsen or new symptoms develop, consult a GP.',
    ],
    warning_signs: [
      'Fever rising above 38.5°C that does not respond to paracetamol',
      'Symptoms significantly worsening over 24 hours',
      'Difficulty breathing or chest pain developing',
      'Severe or unusual headache unlike any you have had before',
    ],
    self_care_tips: [
      'Get plenty of sleep , your immune system does its best work when you rest.',
      'Eat light, nourishing meals , soups and fruits are ideal.',
      'Avoid alcohol and smoking, which can worsen symptoms.',
      'A short walk in fresh air can help if you feel up to it.',
    ],
    disclaimer: 'This assessment is for informational purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional for persistent or worsening symptoms.',
  };
}

export async function POST(req: NextRequest) {
  try {
    const input: TriageInput = await req.json();
    // Simulate realistic AI analysis time
    await new Promise(resolve => setTimeout(resolve, 2800));
    const result = getMockResult(input);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
