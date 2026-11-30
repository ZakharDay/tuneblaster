// Copy of zakharday.js adapted to the fixed effect chains.
// Before the fix only the last effect of every chain/bus was wired in.
// Every other effect is marked enabled: false to keep the original sound;
// its wet stays as designed and is used once the effect is switched on.

const props = {
  instruments: [
    {
      name: 'Bass',
      type: 'ToneSynth',
      settings: {
        preset: 0,
        sequence: 0,
        chain: 'Chain 1',
        lockedToChain: true
      },
      presets: [
        {
          volume: -10,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.4,
            attackCurve: 'exponential',
            decay: 0.6,
            decayCurve: 'exponential',
            sustain: 0.8,
            release: 0,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'triangle',
            modulationType: 'square',
            phase: 2,
            harmonicity: 0.5
          }
        },
        {
          volume: -16,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.2,
            release: 1.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'sawtooth',
            modulationType: 'sine',
            phase: 6,
            harmonicity: 0.5
          }
        },
        {
          volume: -14,
          detune: 0,
          portamento: 0.02,
          envelope: {
            attack: 0.01,
            attackCurve: 'exponential',
            decay: 0.15,
            decayCurve: 'exponential',
            sustain: 0.3,
            release: 0.2,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'square',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        }
      ],
      sequences: [
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '1:0:0',
              noteName: 'E2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '2:0:0',
              noteName: 'A2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '3:0:0',
              noteName: 'G2',
              duration: '1n',
              velocity: 1
            }
          ],
          duration: '4m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '1:0:0',
              noteName: 'E2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '2:0:0',
              noteName: 'A2',
              duration: '1n',
              velocity: 1
            },
            {
              time: '3:0:0',
              noteName: 'G2',
              duration: '1n',
              velocity: 1
            }
          ],
          duration: '4m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:0:2',
              noteName: 'C2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '0:1:0',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '0:1:2',
              noteName: 'C2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '0:2:0',
              noteName: 'C2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:2:2',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '0:3:0',
              noteName: 'C2',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '0:3:2',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '1:0:0',
              noteName: 'E2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:0:2',
              noteName: 'E2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '1:1:0',
              noteName: 'E3',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '1:1:2',
              noteName: 'E2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '1:2:0',
              noteName: 'E2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:2:2',
              noteName: 'E3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '1:3:0',
              noteName: 'E2',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '1:3:2',
              noteName: 'E3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '2:0:0',
              noteName: 'A2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:0:2',
              noteName: 'A2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '2:1:0',
              noteName: 'A3',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '2:1:2',
              noteName: 'A2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '2:2:0',
              noteName: 'A2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:2:2',
              noteName: 'A3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '2:3:0',
              noteName: 'A2',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '2:3:2',
              noteName: 'A3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '3:0:0',
              noteName: 'G2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:0:2',
              noteName: 'G2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '3:1:0',
              noteName: 'G3',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '3:1:2',
              noteName: 'G2',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '3:2:0',
              noteName: 'G2',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:2:2',
              noteName: 'G3',
              duration: '16n',
              velocity: 0.6
            },
            {
              time: '3:3:0',
              noteName: 'G2',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '3:3:2',
              noteName: 'G3',
              duration: '16n',
              velocity: 0.6
            }
          ],
          duration: '4m',
          loop: true
        }
      ]
    },
    {
      name: 'Melody',
      type: 'ToneSynth',
      settings: {
        preset: 2,
        sequence: 2,
        chain: 'Chain 2',
        lockedToChain: true
      },
      presets: [
        {
          volume: -15,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.2,
            release: 1.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'triangle',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        },
        {
          volume: -20,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.2,
            release: 1.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'sawtooth',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        },
        {
          volume: -20,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.2,
            release: 1.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'sawtooth',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        },
        {
          volume: -18,
          detune: 0,
          portamento: 0,
          envelope: {
            attack: 0.005,
            attackCurve: 'exponential',
            decay: 0.3,
            decayCurve: 'exponential',
            sustain: 0.1,
            release: 0.8,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'triangle',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        }
      ],
      sequences: [
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:0:2',
              noteName: 'A4',
              duration: '1n',
              velocity: 1
            },
            {
              time: '0:1:0',
              noteName: 'E4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:2:0',
              noteName: 'G4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:0',
              noteName: 'C4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:1',
              noteName: 'E4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:2',
              noteName: 'G4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:0:0',
              noteName: 'D4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:1:0',
              noteName: 'G4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:1:2',
              noteName: 'E4',
              duration: '4n',
              velocity: 0.7
            },
            {
              time: '1:1:3',
              noteName: 'D5',
              duration: '4n',
              velocity: 0.8
            },
            {
              time: '1:2:0',
              noteName: 'C4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:3:0',
              noteName: 'G4',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:3:2',
              noteName: 'C5',
              duration: '4n',
              velocity: 1
            }
          ],
          duration: '2m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:0:2',
              noteName: 'A5',
              duration: '1n',
              velocity: 1
            },
            {
              time: '0:1:0',
              noteName: 'E5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:2:0',
              noteName: 'G5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:0',
              noteName: 'C5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:1',
              noteName: 'E5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '0:3:2',
              noteName: 'G5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:0:0',
              noteName: 'D5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:1:0',
              noteName: 'G5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:1:2',
              noteName: 'E5',
              duration: '4n',
              velocity: 0.7
            },
            {
              time: '1:1:3',
              noteName: 'D6',
              duration: '4n',
              velocity: 0.8
            },
            {
              time: '1:2:0',
              noteName: 'C5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:3:0',
              noteName: 'G5',
              duration: '4n',
              velocity: 1
            },
            {
              time: '1:3:2',
              noteName: 'C6',
              duration: '4n',
              velocity: 1
            }
          ],
          duration: '2m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C5',
              duration: '1n',
              velocity: 1
            },
            {
              time: '1:0:0',
              noteName: 'E5',
              duration: '1n',
              velocity: 1
            },
            {
              time: '2:0:0',
              noteName: 'A5',
              duration: '1n',
              velocity: 1
            },
            {
              time: '3:0:0',
              noteName: 'G5',
              duration: '1n',
              velocity: 1
            }
          ],
          duration: '4m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:0:2',
              noteName: 'E5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '0:1:0',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '0:1:2',
              noteName: 'C6',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '0:2:0',
              noteName: 'E6',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:2:2',
              noteName: 'C6',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '0:3:0',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '0:3:2',
              noteName: 'E5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '1:0:0',
              noteName: 'E5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:0:2',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '1:1:0',
              noteName: 'B5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '1:1:2',
              noteName: 'E6',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '1:2:0',
              noteName: 'G6',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:2:2',
              noteName: 'E6',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '1:3:0',
              noteName: 'B5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '1:3:2',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '2:0:0',
              noteName: 'A4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:0:2',
              noteName: 'C5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '2:1:0',
              noteName: 'E5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '2:1:2',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '2:2:0',
              noteName: 'C6',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:2:2',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '2:3:0',
              noteName: 'E5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '2:3:2',
              noteName: 'C5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '3:0:0',
              noteName: 'G4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:0:2',
              noteName: 'B4',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '3:1:0',
              noteName: 'D5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '3:1:2',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '3:2:0',
              noteName: 'B5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:2:2',
              noteName: 'G5',
              duration: '16n',
              velocity: 0.7
            },
            {
              time: '3:3:0',
              noteName: 'D5',
              duration: '16n',
              velocity: 0.8
            },
            {
              time: '3:3:2',
              noteName: 'B4',
              duration: '16n',
              velocity: 0.7
            }
          ],
          duration: '4m',
          loop: true
        }
      ]
    },
    {
      name: 'Ambient',
      type: 'ToneSynth',
      settings: {
        preset: 2,
        sequence: 2,
        chain: 'Chain 3',
        lockedToChain: true
      },
      presets: [
        {
          volume: -16,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.4,
            release: 0.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'triangle',
            modulationType: 'sine',
            phase: 6,
            harmonicity: 0.5
          }
        },
        {
          volume: -10,
          detune: 0,
          portamento: 0.05,
          envelope: {
            attack: 0.05,
            attackCurve: 'exponential',
            decay: 0.2,
            decayCurve: 'exponential',
            sustain: 0.2,
            release: 1.5,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'sawtooth',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        },
        {
          volume: -10,
          detune: 0,
          portamento: 0.9,
          envelope: {
            attack: 0.1,
            attackCurve: 'exponential',
            decay: 0.4,
            decayCurve: 'exponential',
            sustain: 0.8,
            release: 0.6,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'square',
            modulationType: 'triangle',
            phase: 8,
            harmonicity: 0.5
          }
        },
        {
          volume: -14,
          detune: 0,
          portamento: 0.3,
          envelope: {
            attack: 1.5,
            attackCurve: 'exponential',
            decay: 1,
            decayCurve: 'exponential',
            sustain: 0.8,
            release: 3,
            releaseCurve: 'exponential'
          },
          oscillator: {
            type: 'triangle',
            modulationType: 'sine',
            phase: 0,
            harmonicity: 0.5
          }
        }
      ],
      sequences: [
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:0:1',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:0:2',
              noteName: 'C5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:0:3',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '0:1:0',
              noteName: 'A5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '0:1:2',
              noteName: 'C7',
              duration: '16n',
              velocity: 0.6
            },
            //
            //
            {
              time: '1:0:0',
              noteName: 'E4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:0:1',
              noteName: 'E5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:0:2',
              noteName: 'C3',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:0:3',
              noteName: 'E4',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '1:1:0',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:1:2',
              noteName: 'C3',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:2:2',
              noteName: 'A5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '1:3:2',
              noteName: 'G6',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '2:0:0',
              noteName: 'A5',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:0:1',
              noteName: 'A4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:0:2',
              noteName: 'A3',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:0:3',
              noteName: 'A4',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '2:1:0',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '2:1:2',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '3:0:0',
              noteName: 'G4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:0:1',
              noteName: 'G4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:0:2',
              noteName: 'G4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:0:3',
              noteName: 'G4',
              duration: '16n',
              velocity: 1
            },
            //
            //
            {
              time: '3:1:0',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:1:2',
              noteName: 'C4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:2:2',
              noteName: 'A4',
              duration: '16n',
              velocity: 1
            },
            {
              time: '3:3:2',
              noteName: 'E5',
              duration: '16n',
              velocity: 1
            }
          ],
          duration: '4m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:0:1',
              noteName: 'C4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:0:2',
              noteName: 'C5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:0:3',
              noteName: 'C4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:1:0',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:1:1',
              noteName: 'C7',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:1:2',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:1:3',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:2:0',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:2:1',
              noteName: 'C7',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:2:2',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:2:3',
              noteName: 'A5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:3:0',
              noteName: 'E4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:3:1',
              noteName: 'E5',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:3:2',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:3:3',
              noteName: 'E4',
              duration: '16n',
              velocity: 0.2
            }
          ],
          duration: '1m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '0:3:0',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '1:0:0',
              noteName: 'G3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '2:0:0',
              noteName: 'A3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '3:0:0',
              noteName: 'E3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '4:0:0',
              noteName: 'C3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '4:3:0',
              noteName: 'E4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '4:3:2',
              noteName: 'A4',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '5:0:0',
              noteName: 'G3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '6:0:0',
              noteName: 'A3',
              duration: '16n',
              velocity: 0.2
            },
            {
              time: '7:0:0',
              noteName: 'E3',
              duration: '16n',
              velocity: 0.2
            }
          ],
          duration: '8m',
          loop: true
        },
        {
          sequence: [
            {
              time: '0:0:0',
              noteName: 'E4',
              duration: '2m',
              velocity: 0.4
            },
            {
              time: '2:0:0',
              noteName: 'D4',
              duration: '1m',
              velocity: 0.35
            },
            {
              time: '3:0:0',
              noteName: 'C4',
              duration: '1m',
              velocity: 0.35
            },
            {
              time: '4:0:0',
              noteName: 'A3',
              duration: '2m',
              velocity: 0.4
            },
            {
              time: '6:0:0',
              noteName: 'B3',
              duration: '2m',
              velocity: 0.35
            }
          ],
          duration: '8m',
          loop: true
        }
      ]
    }
  ],
  chains: [
    {
      name: 'Chain 1',
      settings: {
        preset: 0,
        effects: ['AutoFilter', 'Chebyshev', 'Chorus'],
        bus: 'Bus 1'
      },
      presets: [
        {
          AutoFilter: {
            enabled: false,
            wet: 1,
            type: 'sine',
            frequency: 0.25,
            depth: 1,
            baseFrequency: 150,
            octaves: 4,
            filter: {
              type: 'lowpass',
              frequency: 200,
              rolloff: -24,
              Q: 4
            }
          },
          Chebyshev: {
            enabled: false,
            wet: 0.15,
            order: 3,
            oversample: '2x'
          },
          Chorus: {
            wet: 0.3,
            type: 'sine',
            frequency: 1.5,
            delayTime: 3.5,
            depth: 0.7,
            spread: 180
          }
        },
        {
          AutoFilter: {
            enabled: false,
            wet: 1,
            type: 'sine',
            frequency: 0.25,
            depth: 1,
            baseFrequency: 150,
            octaves: 4,
            filter: {
              type: 'lowpass',
              frequency: 200,
              rolloff: -24,
              Q: 4
            }
          },
          Chebyshev: {
            enabled: false,
            wet: 0.15,
            order: 3,
            oversample: '2x'
          },
          Chorus: {
            wet: 0.2,
            type: 'sawtooth',
            frequency: 600,
            delayTime: 3.5,
            depth: 0.7,
            spread: 180
          }
        },
        {
          AutoFilter: {
            wet: 1,
            type: 'sine',
            frequency: 0.25,
            depth: 1,
            baseFrequency: 150,
            octaves: 4,
            filter: {
              type: 'lowpass',
              frequency: 200,
              rolloff: -24,
              Q: 4
            }
          },
          Chebyshev: {
            wet: 0.15,
            order: 3,
            oversample: '2x'
          },
          Chorus: {
            wet: 0.2,
            type: 'sine',
            frequency: 1.5,
            delayTime: 3.5,
            depth: 0.7,
            spread: 180
          }
        }
      ]
    },
    {
      name: 'Chain 2',
      settings: {
        preset: 0,
        effects: ['Distortion', 'BitCrusher', 'FrequencyShifter', 'Phaser'],
        bus: 'Bus 2'
      },
      presets: [
        {
          Distortion: {
            enabled: false,
            wet: 0,
            distortion: 0,
            oversample: '4x'
          },
          BitCrusher: {
            wet: 0,
            bits: 4
          },
          FrequencyShifter: {
            enabled: false,
            wet: 0.25,
            frequency: 3
          },
          Phaser: {
            enabled: false,
            wet: 0.5,
            frequency: 0.3,
            octaves: 3,
            stages: 10,
            Q: 6,
            baseFrequency: 600
          }
        },
        {
          Distortion: {
            enabled: false,
            wet: 0.4,
            distortion: 0,
            oversample: '4x'
          },
          BitCrusher: {
            wet: 0,
            bits: 4
          },
          FrequencyShifter: {
            enabled: false,
            wet: 0.25,
            frequency: 3
          },
          Phaser: {
            enabled: false,
            wet: 0.5,
            frequency: 0.3,
            octaves: 3,
            stages: 10,
            Q: 6,
            baseFrequency: 600
          }
        },
        {
          Distortion: {
            enabled: false,
            wet: 0.4,
            distortion: 0,
            oversample: '4x'
          },
          BitCrusher: {
            wet: 0,
            bits: 4
          },
          FrequencyShifter: {
            enabled: false,
            wet: 0.25,
            frequency: 3
          },
          Phaser: {
            enabled: false,
            wet: 0.5,
            frequency: 0.3,
            octaves: 3,
            stages: 10,
            Q: 6,
            baseFrequency: 600
          }
        },
        {
          Distortion: {
            enabled: false,
            wet: 0.4,
            distortion: 0,
            oversample: '4x'
          },
          BitCrusher: {
            enabled: false,
            wet: 0,
            bits: 4
          },
          FrequencyShifter: {
            wet: 0.25,
            frequency: 3
          },
          Phaser: {
            wet: 0.5,
            frequency: 0.3,
            octaves: 3,
            stages: 10,
            Q: 6,
            baseFrequency: 600
          }
        }
      ]
    },
    {
      name: 'Chain 3',
      settings: {
        preset: 0,
        effects: [
          'Chorus',
          'Tremolo',
          'Vibrato',
          'PitchShift',
          'AutoPanner',
          'FeedbackDelay'
        ],
        bus: 'Bus 3'
      },
      presets: [
        {
          Chorus: {
            enabled: false,
            wet: 0.6,
            type: 'square',
            frequency: 4,
            delayTime: 0.3,
            depth: 0.3,
            spread: 180
          },
          Tremolo: {
            enabled: false,
            wet: 0.6,
            frequency: 10,
            type: 'square',
            depth: 0.5,
            spread: 180
          },
          Vibrato: {
            enabled: false,
            wet: 0.4,
            maxDelay: 0.005,
            frequency: 0.5,
            depth: 0.2,
            type: 'sine'
          },
          PitchShift: {
            enabled: false,
            wet: 0.3,
            pitch: 12,
            windowSize: 0.1,
            delayTime: 0,
            feedback: 0.3
          },
          AutoPanner: {
            enabled: false,
            wet: 0.6,
            type: 'sine',
            frequency: 0.1,
            depth: 0.8
          },
          FeedbackDelay: {
            wet: 0.8,
            delayTime: '16n',
            maxDelay: 16
          }
        },
        {
          Chorus: {
            enabled: false,
            wet: 0.6,
            type: 'square',
            frequency: 4,
            delayTime: 0.3,
            depth: 0.3,
            spread: 180
          },
          Tremolo: {
            enabled: false,
            wet: 0.6,
            frequency: 40,
            type: 'square',
            depth: 0.9,
            spread: 180
          },
          Vibrato: {
            enabled: false,
            wet: 0.4,
            maxDelay: 0.005,
            frequency: 0.5,
            depth: 0.2,
            type: 'sine'
          },
          PitchShift: {
            enabled: false,
            wet: 0.3,
            pitch: 12,
            windowSize: 0.1,
            delayTime: 0,
            feedback: 0.3
          },
          AutoPanner: {
            enabled: false,
            wet: 0.6,
            type: 'sine',
            frequency: 0.1,
            depth: 0.8
          },
          FeedbackDelay: {
            wet: 0.8,
            delayTime: '16n',
            maxDelay: 16
          }
        },
        {
          Chorus: {
            enabled: false,
            wet: 1,
            type: 'square',
            frequency: 600,
            delayTime: 60,
            depth: 0.3,
            spread: 180
          },
          Tremolo: {
            enabled: false,
            wet: 1,
            frequency: 600,
            type: 'triangle',
            depth: 0.9,
            spread: 180
          },
          Vibrato: {
            enabled: false,
            wet: 0.4,
            maxDelay: 0.005,
            frequency: 0.5,
            depth: 0.2,
            type: 'sine'
          },
          PitchShift: {
            enabled: false,
            wet: 0.3,
            pitch: 12,
            windowSize: 0.1,
            delayTime: 0,
            feedback: 0.3
          },
          AutoPanner: {
            enabled: false,
            wet: 0.6,
            type: 'sine',
            frequency: 0.1,
            depth: 0.8
          },
          FeedbackDelay: {
            wet: 1,
            delayTime: 6,
            maxDelay: 16
          }
        },
        {
          Chorus: {
            wet: 0.5,
            type: 'sine',
            frequency: 0.8,
            delayTime: 4,
            depth: 0.6,
            spread: 180
          },
          Tremolo: {
            enabled: false,
            wet: 0.6,
            frequency: 10,
            type: 'square',
            depth: 0.5,
            spread: 180
          },
          Vibrato: {
            wet: 0.4,
            maxDelay: 0.005,
            frequency: 0.5,
            depth: 0.2,
            type: 'sine'
          },
          PitchShift: {
            wet: 0.3,
            pitch: 12,
            windowSize: 0.1,
            delayTime: 0,
            feedback: 0.3
          },
          AutoPanner: {
            wet: 0.6,
            type: 'sine',
            frequency: 0.1,
            depth: 0.8
          },
          FeedbackDelay: {
            wet: 0.4,
            delayTime: 0.75,
            maxDelay: 16
          }
        }
      ]
    }
  ],
  busses: [
    {
      name: 'Bus 1',
      settings: {
        preset: 0,
        effects: ['PingPongDelay', 'Reverb'],
        channel: 'Channel 1'
      },
      presets: [
        {
          PingPongDelay: {
            wet: 0.2,
            delayTime: 0.25,
            maxDelayTime: 1
          },
          Reverb: {
            enabled: false,
            wet: 0.2,
            decay: 0.8,
            preDelay: 0.01
          }
        },
        {
          PingPongDelay: {
            wet: 0.4,
            delayTime: 0.5,
            maxDelayTime: 1
          },
          Reverb: {
            enabled: false,
            wet: 0.2,
            decay: 0.8,
            preDelay: 0.01
          }
        },
        {
          PingPongDelay: {
            wet: 0.15,
            delayTime: 0.375,
            maxDelayTime: 1
          },
          Reverb: {
            wet: 0.2,
            decay: 0.8,
            preDelay: 0.01
          }
        }
      ]
    },
    {
      name: 'Bus 2',
      settings: {
        preset: 0,
        effects: ['PingPongDelay', 'Reverb', 'StereoWidener'],
        channel: 'Channel 2'
      },
      presets: [
        {
          PingPongDelay: {
            enabled: false,
            wet: 0.6,
            delayTime: 1,
            maxDelayTime: 4
          },
          Reverb: {
            wet: 0.3,
            decay: 3,
            preDelay: 0.2
          },
          StereoWidener: {
            enabled: false,
            wet: 1,
            width: 0.75
          }
        },
        {
          PingPongDelay: {
            enabled: false,
            wet: 0.2,
            delayTime: 0.6,
            maxDelayTime: 1
          },
          Reverb: {
            wet: 0.6,
            decay: 1.5,
            preDelay: 0.01
          },
          StereoWidener: {
            enabled: false,
            wet: 1,
            width: 0.75
          }
        },
        {
          PingPongDelay: {
            wet: 0.3,
            delayTime: 0.375,
            maxDelayTime: 1
          },
          Reverb: {
            wet: 0.4,
            decay: 4,
            preDelay: 0.05
          },
          StereoWidener: {
            wet: 1,
            width: 0.75
          }
        }
      ]
    },
    {
      name: 'Bus 3',
      settings: {
        preset: 0,
        effects: ['Reverb', 'FeedbackDelay', 'StereoWidener'],
        channel: 'Channel 3'
      },
      presets: [
        {
          Reverb: {
            wet: 0.4,
            decay: 3,
            preDelay: 0.6
          },
          FeedbackDelay: {
            enabled: false,
            wet: 0.25,
            delayTime: 0.5,
            maxDelay: 2
          },
          StereoWidener: {
            enabled: false,
            wet: 1,
            width: 0.75
          }
        },
        {
          Reverb: {
            wet: 0.6,
            decay: 1.5,
            preDelay: 0.01
          },
          FeedbackDelay: {
            enabled: false,
            wet: 0.25,
            delayTime: 0.5,
            maxDelay: 2
          },
          StereoWidener: {
            enabled: false,
            wet: 1,
            width: 0.75
          }
        },
        {
          Reverb: {
            wet: 0.5,
            decay: 8,
            preDelay: 0.1
          },
          FeedbackDelay: {
            wet: 0.25,
            delayTime: 0.5,
            maxDelay: 2
          },
          StereoWidener: {
            wet: 1,
            width: 0.8
          }
        }
      ]
    }
  ],
  channels: [
    {
      name: 'Channel 1',
      settings: {
        volume: 0,
        pan: 0,
        mute: false,
        solo: false
      }
    },
    {
      name: 'Channel 2',
      settings: {
        volume: 0,
        pan: 0,
        mute: false,
        solo: false
      }
    },
    {
      name: 'Channel 3',
      settings: {
        volume: 0,
        pan: 0,
        mute: false,
        solo: false
      }
    }
  ]
}

export { props }
